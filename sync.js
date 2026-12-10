// Abgleich mit dem eigenen Server (Raspberry Pi, über Tailscale).
// Die App bleibt „local first“: Alles wird zuerst auf dem iPhone gespeichert. Ist der Server erreichbar,
// lädt die App ihren Stand hoch (PUT api/daten) und holt den Coach-Plan (GET api/plan).
// Ohne Server (z. B. Test-Seite auf GitHub Pages) passiert hier nichts.
import fit from './store.js';

const KEY = 'fitSync';
const S = Object.assign({ rev: null, offen: false, ersetzen: false, etag: null, zuletzt: 0, fehler: '' }, lesen());
function lesen() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
function merken() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* egal */ } }

let server = null; // null = noch nicht geprüft, false = keiner da, true = erreichbar
let version = null; // App-Version beim Laden (vom Server)
let aenderungen = 0, timer = 0, laeuft = false;

const TRAINING = ['Detail', 'Log', 'Plan', 'Done'];
const imTraining = () => TRAINING.includes((location.hash.match(/^#\/(\w+)/) || [])[1]);

async function anfrage(pfad, opt = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), opt.zeit || 8000);
  try {
    return await fetch(pfad, Object.assign({ cache: 'no-store', credentials: 'same-origin', signal: ctl.signal }, opt));
  } finally { clearTimeout(t); }
}
const json = async (r) => { try { return await r.json(); } catch (e) { return null; } };

// Ist ein Server da? Merkt sich die App-Version; ändert sie sich später, lädt die App neu (nicht mitten im Training).
const OHNE_SERVER = /\.github\.io$/.test(location.hostname); // Test-Seite: dort gibt es keinen Server
async function pruefen() {
  if (OHNE_SERVER) { server = false; return false; }
  try {
    const r = await anfrage('api/version', { zeit: 5000 });
    const x = r.ok && (r.headers.get('content-type') || '').includes('json') ? await json(r) : null;
    if (!x || !x.app) { server = false; return false; }
    server = true;
    if (version === null) version = x.app;
    else if (x.app !== version && !imTraining() && !fit.daten().laufend) location.reload();
    return true;
  } catch (e) { server = false; return false; }
}

// Coach-Plan holen
async function planHolen() {
  const r = await anfrage('api/plan', { headers: S.etag ? { 'If-None-Match': S.etag } : {} });
  if (r.status === 304 || r.status === 404 || r.status === 204) return;
  if (!r.ok) throw new Error('Plan ' + r.status);
  const plan = await json(r);
  if (!plan || !plan.tage) return;
  try { fit.planSetzen(plan); S.etag = r.headers.get('ETag'); } catch (e) { S.fehler = 'Plan: ' + e.message; }
}

const anzahl = (d) => (d && Array.isArray(d.einheiten) ? d.einheiten.length : 0);
const trainings = (n) => n + (n === 1 ? ' Training' : ' Trainings');
const fragen = (server, hier) => confirm(
  'Auf deinem Server liegt ein anderer Stand (' + trainings(anzahl(server)) + ', auf diesem iPhone ' + anzahl(hier) + ').\n\n' +
  'OK: Stand vom Server übernehmen.\nAbbrechen: Stand von diesem iPhone behalten und auf den Server laden (der Server hebt den alten Stand auf).'
);

// Beim ersten Kontakt: Server-Stand holen und entscheiden, wer recht hat
async function ersterKontakt() {
  const r = await anfrage('api/daten');
  if (!r.ok) { if (r.status === 404) { S.rev = null; S.offen = true; return; } throw new Error('Daten ' + r.status); }
  const x = await json(r) || {};
  const sd = x.daten, hier = fit.daten();
  S.rev = x.rev || null;
  if (!sd || !anzahl(sd) && !(sd.gewicht || []).length) { S.offen = true; return; }        // Server leer: hochladen
  if (!anzahl(hier) && !(hier.gewicht || []).length) { fit.vomServer(sd); S.offen = false; return; } // iPhone leer: übernehmen
  if (JSON.stringify(sd.einheiten) === JSON.stringify(hier.einheiten)) { S.offen = true; return; }
  if (fragen(sd, hier)) { fit.vomServer(sd); S.offen = false; } else { S.offen = true; S.ersetzen = true; }
}

// Eigenen Stand hochladen
// still = App geht gerade in den Hintergrund: nichts fragen, nur senden, was ohne Rückfrage geht
async function senden(still, nochmal) {
  if (!S.offen) return;
  const vorher = aenderungen;
  const d = Object.assign({}, fit.daten());
  delete d.coach;
  const body = JSON.stringify(d);
  const r = await anfrage('api/daten' + (S.ersetzen ? '?ersetzen=1' : ''), {
    method: 'PUT', keepalive: !!still && body.length < 60000,
    headers: Object.assign({ 'Content-Type': 'application/json' }, S.rev ? { 'If-Match': S.rev } : {}),
    body
  });
  if (r.ok) {
    const x = await json(r) || {};
    S.rev = x.rev || S.rev;
    S.ersetzen = false;
    if (aenderungen === vorher) S.offen = false;
    return;
  }
  if (r.status === 409) {
    const x = await json(r) || {};
    S.rev = x.rev || S.rev;
    if (still) return; // beim nächsten Öffnen fragen
    if (x.daten && fragen(x.daten, fit.daten())) { fit.vomServer(x.daten); S.offen = false; S.ersetzen = false; return; }
    S.ersetzen = true; // Stand vom iPhone behalten: gleich noch einmal mit ?ersetzen=1
    if (!nochmal) return senden(false, true);
    return;
  }
  throw new Error('Senden ' + r.status);
}

async function abgleichen() {
  if (laeuft) return;
  laeuft = true;
  try {
    if (!(await pruefen())) return;
    if (!S.rev && !S.zuletzt) await ersterKontakt();
    await senden();
    await planHolen();
    S.zuletzt = Date.now();
    S.fehler = '';
  } catch (e) {
    S.fehler = String(e && e.message || e);
  } finally {
    laeuft = false;
    merken();
    if (S.offen && server && aenderungen) bald(30000);
  }
}
function bald(ms) { clearTimeout(timer); timer = setTimeout(abgleichen, ms); }

fit.beiAenderung((art) => {
  if (art === 'plan' || art === 'server') return;
  aenderungen++;
  S.offen = true;
  if (art === 'ersetzen') S.ersetzen = true;
  merken();
  if (server !== false) bald(3000);
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') abgleichen();
  else if (S.offen && server) { clearTimeout(timer); senden(true).then(merken, () => {}); }
});
window.addEventListener('online', () => abgleichen());

// Für die Einstellungen: kurzer Status
export function status() {
  if (server === false || server === null) return null;
  if (S.fehler) return 'Fehler beim Abgleich';
  if (S.offen) return 'Wartet auf Abgleich';
  if (!S.zuletzt) return 'Verbinde …';
  const d = new Date(S.zuletzt);
  return 'Abgeglichen ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}
fit.syncStatus = status;
fit.abgleichen = abgleichen;

abgleichen();
