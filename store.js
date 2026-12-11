// Alle Daten der App, gespeichert auf diesem Gerät (localStorage "fitDaten").
// Die Bildschirme lesen über window.__fit; im Design-Canvas fehlt es, dort zeigen sie Beispieldaten.
import { UEBUNGEN, TESTPLAN, AUFWAERMEN, bilder } from './data/uebungen.js';

const KEY = 'fitDaten', V = 1;
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const pad = (n) => String(n).padStart(2, '0');
const key = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const day = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const heuteKey = () => key(new Date());
const kgText = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

const frisch = () => ({
  v: V, seit: heuteKey(),
  // name und figur: vorbereitet für zwei Personen mit je eigenem iPhone (Figur 'm' oder 'w' für die Animationen)
  profil: { name: 'Friedrich', figur: 'm', groesse: 1.72, geburt: '1992-03', ziel: 'Muskelaufbau', tage: ['Di', 'Mi', 'Fr', 'So'], dauer: 60, verschieben: true, ausgeschlossen: [] },
  gewicht: [], masse: [], einheiten: [], laufend: null, checkins: []
});

let D = laden();
let geprueft = '';
function laden() {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (x && x.v === V) {
      const f = frisch(), d = Object.assign(f, x, { profil: Object.assign(f.profil, x.profil) });
      // 11.12.: der alte Standard 1,82 m war falsch, Friedrich ist 1,72 m (einmalig korrigieren)
      d.migriert = d.migriert || [];
      if (!d.migriert.includes('groesse172')) { if (d.profil.groesse === 1.82) d.profil.groesse = 1.72; d.migriert.push('groesse172'); }
      return d;
    }
  } catch (e) { /* kaputte Daten: neu anfangen */ }
  return frisch();
}
// wer wissen will, dass sich die Daten geändert haben (der Abgleich mit dem Server)
const horcher = [];
function speichern(art) {
  try { localStorage.setItem(KEY, JSON.stringify(D)); localStorage.setItem('fitGespeichert', String(Date.now())); } catch (e) { /* Speicher voll oder aus */ }
  horcher.forEach((f) => { try { f(art || 'daten'); } catch (e) { /* egal */ } });
}
const neu = () => { if (window.__redraw) window.__redraw(); };

// ---------- Coach-Plan ----------
// Der Coach (Muse) entscheidet alles: an welchen Tagen trainiert wird, welche Übungen in welcher Reihenfolge,
// Sätze, Wiederholungen, Gewicht, Pause, Hinweise und die Coach-Texte. Die App rechnet daran nichts selbst aus.
// Format (D.coach): { von, stand, texte: { uebersicht, ruhetag, erledigt },
//   tage: { 'JJJJ-MM-TT': { titel, dauer, text, uebungen: [{ id, saetze, wdh, kg, pause, hinweis }] } } }
// Vergangene Tage wandern nach D.plaene, damit Kalender und Konstanz wissen, was geplant war.
const coachPlan = () => D.coach || { tage: {}, texte: {} };
const tagPlan = (k) => coachPlan().tage[k] || (D.plaene && D.plaene[k]) || null;
const istTag = (d) => !!tagPlan(key(d));
const einheitAm = (k) => D.einheiten.find((e) => e.d === k);
function archivieren() {
  const k0 = heuteKey(), t = coachPlan().tage;
  D.plaene = D.plaene || {};
  Object.keys(t).forEach((k) => { if (k < k0) { D.plaene[k] = t[k]; delete t[k]; } });
}
function planSetzen(plan) {
  if (!plan || typeof plan.tage !== 'object') throw new Error('Kein Plan');
  Object.values(plan.tage).forEach((t) => (t.uebungen || []).forEach((x) => { if (!UEBUNGEN[x.id]) throw new Error('Unbekannte Übung: ' + x.id); }));
  archivieren();
  D.coach = Object.assign({ texte: {} }, plan);
  speichern('plan');
  neu();
}
// Testplan von Claude, bis Muse übernimmt: zwei Einheiten im Wechsel an den Wunsch-Tagen, vier Wochen voraus
function testplan() {
  const t0 = day(heuteKey()), tage = {}, ep = new Date(2026, 11, 1);
  for (let i = 0; i < 28; i++) {
    const d = plus(t0, i);
    if (!D.profil.tage.includes(WD[d.getDay()])) continue;
    let n = 0;
    for (let x = new Date(ep); x < d; x = plus(x, 1)) if (D.profil.tage.includes(WD[x.getDay()])) n++;
    const e = TESTPLAN[n % TESTPLAN.length];
    tage[key(d)] = { titel: e.titel, dauer: e.dauer, text: e.text, uebungen: e.ex.map((x) => Object.assign({}, x)) };
  }
  return { von: 'Testplan', stand: new Date().toISOString(), texte: { uebersicht: 'Testplan von Claude, bis Muse das Coaching übernimmt.', ruhetag: 'Heute ist kein Training geplant.' }, tage };
}
function planPruefen() {
  geprueft = heuteKey();
  archivieren();
  if (!D.coach || D.coach.von === 'Testplan') { const tp = testplan(); if (!D.coach || JSON.stringify(D.coach.tage) !== JSON.stringify(tp.tage)) D.coach = tp; }
  speichern('plan');
}

// Animationen passend zur Figur der Person (Frau: assets/ex/w/…, sobald es sie für die Übung gibt)
const mitBildern = (u) => Object.assign({}, u, { sprites: bilder(u.id, D.profil.figur) });

// das letzte erledigte Training einer Übung (für „Neu“ und Rekorde)
function zuletzt(id) {
  for (let i = D.einheiten.length - 1; i >= 0; i--) {
    const x = (D.einheiten[i].ex || []).find((e) => e.id === id && e.saetze && e.saetze.length);
    if (x) return { e: D.einheiten[i], x };
  }
  return null;
}

// heute: Training, Ruhetag oder erledigt
function heute() {
  if (geprueft !== heuteKey()) planPruefen();
  aufraeumen();
  const k = heuteKey();
  const fertig = einheitAm(k);
  if (fertig) return { st: 'erledigt', einheit: fertig, titel: fertig.titel };
  if (D.laufend && D.laufend.d === k) return { st: 'laeuft', titel: D.laufend.titel };
  const tp = tagPlan(k);
  if (tp) return { st: 'training', titel: tp.titel, tag: tp };
  return { st: 'ruhetag' };
}
// ein vergessenes Training vom Vortag wird abgeschlossen (mit dem, was geloggt ist) oder verworfen
function aufraeumen() {
  const L = D.laufend;
  if (!L || L.d === heuteKey()) return;
  const ex = L.order.map((id) => Object.assign({ id }, L.ex[id])).filter((x) => x.saetze && x.saetze.length);
  if (ex.length) D.einheiten.push({ d: L.d, titel: L.titel, start: L.start, ende: L.letzte || L.start, ex: ex.map(saeubern) });
  D.laufend = null;
  speichern();
}
const saeubern = (x) => ({ id: x.id, ziel: x.ziel, saetze: x.saetze, e: x.e || null, r: x.r || null, notiz: x.notiz || '' });

function naechstes() {
  const t0 = day(heuteKey());
  for (let i = 1; i <= 60; i++) { const d = plus(t0, i), tp = tagPlan(key(d)); if (tp) return { d, titel: tp.titel, tage: i }; }
  return null;
}
const dauerMin = (e) => Math.max(1, Math.round(((e.ende || e.start) - e.start) / 60000));
const nameTag = (d, off) => off === 0 ? 'Heute' : off === -1 ? 'Gestern' : off === 1 ? 'Morgen' : WDL[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '.';

// Kalenderleiste: 14 Tage zurück bis 14 Tage voraus
function kalender() {
  const t0 = day(heuteKey()), h = heute(), out = [];
  for (let off = -14; off <= 14; off++) {
    const d = plus(t0, off), k = key(d), tp = tagPlan(k);
    const b = { day: WD[d.getDay()], date: String(d.getDate()), long: nameTag(d, off) };
    let x;
    if (off < 0) {
      const e = einheitAm(k);
      if (e) x = { title: e.titel, note: dauerMin(e) + ' min', st: 'done' };
      else if (tp && k >= D.seit) x = { title: tp.titel, note: 'Ausgefallen', st: 'missed' };
      else x = { title: 'Pause', st: 'rest' };
    } else if (off === 0) {
      if (h.st === 'erledigt') x = { title: h.titel, note: 'Erledigt · ' + dauerMin(h.einheit) + ' min', st: 'done' };
      else if (h.st === 'ruhetag') { const nx = naechstes(); x = { title: 'Ruhetag', note: nx ? (nx.tage === 1 ? 'Morgen: ' : WDL[nx.d.getDay()] + ': ') + nx.titel : '', st: 'rest' }; }
      else x = { title: h.titel, note: h.st === 'laeuft' ? 'Läuft gerade' : 'ca. ' + (tp && tp.dauer || D.profil.dauer) + ' min', st: 'today' };
    } else if (tp) x = { title: tp.titel, note: 'ca. ' + (tp.dauer || D.profil.dauer) + ' min', st: 'plan' };
    else x = { title: 'Pause', st: 'rest' };
    out.push(Object.assign(b, x));
  }
  return out;
}

// Verlauf: die letzten vier Kalenderwochen (Mo bis So)
function verlauf() {
  const t0 = day(heuteKey());
  const mo = plus(t0, -((t0.getDay() + 6) % 7) - 21);
  const weeks = [];
  for (let w = 0; w < 4; w++) {
    const m0 = plus(mo, w * 7);
    const th = new Date(m0.getFullYear(), m0.getMonth(), m0.getDate() + 3);
    const j1 = new Date(th.getFullYear(), 0, 4);
    const kw = 1 + Math.round(((th - j1) / 864e5 - 3 + ((j1.getDay() + 6) % 7)) / 7);
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = plus(m0, i), k = key(d), off = Math.round((d - t0) / 864e5);
      const m = einheitAm(k) ? 'd' : off === 0 ? 't' : off < 0 && istTag(d) && k >= D.seit ? 'x' : '';
      days.push({ n: String(d.getDate()), m, future: off > 0 });
    }
    weeks.push({ kw: 'KW ' + kw, days });
  }
  return weeks;
}

// ---------- laufendes Training ----------
const LEER = { titel: 'Noch kein Plan', uebungen: [] };
function plan() {
  if (D.laufend && D.laufend.d === heuteKey()) return D.laufend;
  const nx = naechstes();
  const tp = tagPlan(heuteKey()) || (nx && tagPlan(key(nx.d))) || LEER;
  const items = (tp.uebungen || []).filter((x) => UEBUNGEN[x.id]);
  const order = items.map((x) => x.id), ex = {};
  items.forEach((x) => { ex[x.id] = { ziel: { saetze: x.saetze, wdh: x.wdh, kg: x.kg, pause: x.pause || 60 }, hinweis: x.hinweis || '', neu: !zuletzt(x.id), saetze: [], e: null, r: null, notiz: '', fertig: false }; });
  return { d: heuteKey(), titel: tp.titel, text: tp.text || '', dauer: tp.dauer || D.profil.dauer, order, cur: 0, ex, vorschau: true };
}
function starten() {
  if (D.laufend && D.laufend.d === heuteKey()) return D.laufend;
  const p = plan();
  delete p.vorschau;
  p.start = Date.now();
  D.laufend = p;
  speichern();
  return p;
}
function uebung(i) {
  const p = D.laufend && D.laufend.d === heuteKey() ? D.laufend : plan();
  if (!p.order.length) return null;
  const idx = Math.max(0, Math.min(p.order.length - 1, i == null ? p.cur || 0 : i));
  const id = p.order[idx], u = mitBildern(UEBUNGEN[id]), x = p.ex[id];
  return { i: idx, n: p.order.length, id, u, ziel: x.ziel, saetze: x.saetze, e: x.e, r: x.r, notiz: x.notiz, fertig: x.fertig, pauseBis: x.pauseBis || 0, hinweis: x.hinweis || '' };
}
function aendern(i, fn) {
  const p = starten();
  const id = p.order[i];
  fn(p.ex[id], p);
  p.letzte = Date.now();
  speichern();
}

// Körper: welche Muskelgruppen sich noch erholen (Hauptmuskel 48 h, danach bis 72 h fast erholt)
function koerper() {
  const now = Date.now(), status = {};
  const set = (g, v) => { if (v === 'rec' || !status[g]) status[g] = v; };
  D.einheiten.forEach((e) => {
    const h = (now - (e.ende || e.start)) / 36e5;
    if (h > 72) return;
    (e.ex || []).forEach((x) => {
      const u = UEBUNGEN[x.id];
      if (!u) return;
      Object.entries(u.gruppen).forEach(([g, r]) => {
        if (r === 'h') set(g, h < 48 ? 'rec' : 'mid');
        else if (h < 48) set(g, 'mid');
      });
    });
  });
  const val = { rec: 0.3, mid: 0.7 };
  const h = heute();
  let gs = [];
  if (['training', 'laeuft'].includes(h.st)) plan().order.forEach((id) => Object.entries(UEBUNGEN[id].gruppen).forEach(([g, r]) => { if (r === 'h') gs.push(g); }));
  else gs = Object.keys(status);
  const ready = gs.length ? Math.round(100 * gs.reduce((a, g) => a + (val[status[g]] || 1), 0) / gs.length) : 100;
  const namen = { rec: [], mid: [] };
  const NM = { qu: 'Oberschenkel', hs: 'Beinbeuger', gl: 'Gesäß', ca: 'Waden', sh: 'Schultern', ch: 'Brust', la: 'Rücken', ub: 'oberer Rücken', lb: 'unterer Rücken', bi: 'Bizeps', tri: 'Trizeps', ab: 'Bauch', ob: 'seitlicher Bauch', tr: 'Nacken', fa: 'Unterarme', ad: 'Adduktoren', ti: 'Schienbein' };
  Object.entries(status).forEach(([g, v]) => namen[v].push(NM[g] || g));
  const aria = (namen.rec.length ? namen.rec.join(', ') + ' erholen sich' : '') + (namen.mid.length ? (namen.rec.length ? '; ' : '') + namen.mid.join(', ') + ' fast erholt' : '') + (namen.rec.length || namen.mid.length ? ', Rest bereit' : 'Alles bereit');
  return { status, ready, aria };
}
// Konstanz: Trainings in den letzten vier Wochen gegenüber den geplanten Tagen
function konstanz() {
  const t0 = day(heuteKey());
  let soll = 0, n = 0;
  for (let i = 1; i <= 28; i++) {
    const d = plus(t0, -i), k = key(d);
    if (k < D.seit) continue;
    if (istTag(d)) soll++;
    if (einheitAm(k)) n++;
  }
  if (einheitAm(heuteKey())) { n++; soll++; }
  return { n, soll: Math.max(soll, n) };
}
function coach() {
  const h = heute(), nx = naechstes(), T = coachPlan().texte || {};
  const wann = nx ? (nx.tage === 1 ? 'morgen' : 'am ' + WDL[nx.d.getDay()]) : '';
  const weiter = nx ? ' Nächstes Training ' + wann + ': ' + nx.titel + '.' : '';
  if (h.st === 'erledigt') { const m = dauerMin(h.einheit); return T.erledigt || 'Heute erledigt: ' + h.titel + ' in ' + m + (m === 1 ? ' Minute.' : ' Minuten.') + weiter; }
  if (h.st === 'ruhetag') return (T.ruhetag || 'Heute ist kein Training geplant.') + weiter;
  const tp = h.tag || tagPlan(heuteKey());
  return (tp && tp.text) || T.uebersicht || '';
}
// Rekorde einer Einheit: Übungen mit mehr Gewicht (oder mehr Wdh. beim gleichen Gewicht) als in allen früheren Einheiten
const besser = (a, b) => !b || a.kg > b.kg || (a.kg === b.kg && a.wdh > b.wdh);
function rekordeIn(e) {
  let n = 0;
  (e.ex || []).forEach((x) => {
    let best = null;
    D.einheiten.forEach((f) => { if (f === e || f.d > e.d || (f.d === e.d && f.start >= e.start)) return; (f.ex || []).forEach((y) => { if (y.id === x.id) y.saetze.forEach((s) => { if (besser(s, best)) best = s; }); }); });
    const top = x.saetze.reduce((a, s) => (besser(s, a) ? s : a), null);
    if (best && top && besser(top, best)) n++;
  });
  return n;
}
function aktivitaet() {
  const t0 = day(heuteKey()), h = heute();
  const mo = plus(t0, -((t0.getDay() + 6) % 7));
  const inWoche = D.einheiten.filter((e) => e.d >= key(mo));
  let soll = 0;
  for (let i = 0; i < 7; i++) if (istTag(plus(mo, i))) soll++;
  const load = [];
  for (let i = -6; i <= 0; i++) {
    const d = plus(t0, i), k = key(d);
    const v = D.einheiten.filter((e) => e.d === k).reduce((a, e) => a + dauerMin(e), 0);
    load.push({ day: WD[d.getDay()], v, plan: i === 0 && !v && ['training', 'laeuft'].includes(h.st) ? true : undefined });
  }
  if (load[6].plan) load[6].v = plan().dauer;
  const past = D.einheiten.slice(-5).reverse().map((e) => {
    const d = day(e.d), r = rekordeIn(e);
    return { date: WD[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.', title: e.titel, meta: dauerMin(e) + ' min · ' + e.ex.length + (e.ex.length === 1 ? ' Übung' : ' Übungen'), record: r ? r + '×' : '', recordAria: r ? r + (r === 1 ? ' Rekord' : ' Rekorde') : '' };
  });
  const lim = key(plus(t0, -42)), lifts = [];
  const order = [];
  D.einheiten.forEach((e) => (e.ex || []).forEach((x) => { if (!order.includes(x.id)) order.push(x.id); }));
  order.forEach((id) => {
    const hist = [];
    D.einheiten.forEach((e) => { if (e.d < lim) return; const x = (e.ex || []).find((y) => y.id === id); if (x && x.saetze.length) hist.push(Math.max(...x.saetze.map((s) => s.kg))); });
    if (!hist.length) return;
    const h6 = hist.slice(-6), first = hist[0], best = Math.max(...hist);
    const dp = first ? Math.round((best - first) / first * 100) : 0;
    lifts.push({ name: UEBUNGEN[id] ? UEBUNGEN[id].kurz : id, best: hist.length === 1 ? 'neu' : kgText(best) + ' kg', delta: hist.length === 1 ? '' : (dp > 0 ? '+' : dp < 0 ? '−' : '±') + Math.abs(dp) + ' %', h: hist.length > 1 ? h6 : [] });
  });
  const p = h.st === 'training' ? plan() : null;
  const neuN = p ? p.order.filter((id) => p.ex[id].neu).map((id) => UEBUNGEN[id].kurz) : [];
  return {
    datum: WDL[t0.getDay()] + ', ' + t0.getDate() + '. ' + MON[t0.getMonth()],
    heute: p ? { title: p.titel, meta: p.order.length + ' Übungen' + (neuN.length && neuN.length < p.order.length ? ' · neu: ' + neuN.join(', ') : '') } : null,
    woche: { n: inWoche.length, soll: Math.max(soll, inWoche.length), min: inWoche.reduce((a, e) => a + dauerMin(e), 0), rek: inWoche.reduce((a, e) => a + rekordeIn(e), 0) },
    load, past, lifts: lifts.slice(0, 6)
  };
}

// ---------- Kennzahlen (Form) ----------
// Vier Teilwerte zu je 25 Punkten: Taille (Taille/Größe), Kraft (Trend der geloggten Übungen), Körperfett, Muskeln (FFMI).
// Nur selbst messbare Werte: Maßband, Waage, Trainingslog. Werte älter als 90 Tage zählen nicht mehr.
const GUELTIG = 90;
const stufe = (x, pts) => { // stückweise linear: pts = [[x, punkte], …] aufsteigend nach x
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
  return pts[pts.length - 1][1];
};
function letzter(feld) {
  const lim = key(plus(day(heuteKey()), -GUELTIG));
  const L = feld === 'kg' ? D.gewicht : (D.masse || []);
  for (let i = L.length - 1; i >= 0; i--) if (L[i][feld] != null && L[i].d >= lim) return { d: L[i].d, v: L[i][feld] };
  return null;
}
// Körperfett nach US-Navy-Formel aus Taille, Hals und Größe (nur Männer; Frauen bräuchten die Hüfte)
function fettGeschaetzt() {
  const t = letzter('taille'), h = letzter('hals'), g = D.profil.groesse * 100;
  if (!t || !h || D.profil.figur === 'w' || t.v <= h.v) return null;
  const v = 495 / (1.0324 - 0.19077 * Math.log10(t.v - h.v) + 0.15456 * Math.log10(g)) - 450;
  return { d: t.d < h.d ? t.d : h.d, v: Math.round(v * 10) / 10, geschaetzt: true };
}
const e1rm = (s) => s.kg * (1 + s.wdh / 30);
// Kraft: Veränderung der geschätzten Maximalkraft je Übung in den letzten 6 Wochen, umgerechnet auf 4 Wochen
function kraftTrend() {
  const lim = key(plus(day(heuteKey()), -42)), je = {};
  D.einheiten.forEach((e) => { if (e.d < lim) return; (e.ex || []).forEach((x) => { const b = Math.max(0, ...(x.saetze || []).filter((s) => s.kg > 0).map(e1rm)); if (b) (je[x.id] = je[x.id] || []).push({ d: e.d, b }); }); });
  const r = [];
  Object.values(je).forEach((L) => {
    if (L.length < 2) return;
    const a = L[0], z = L[L.length - 1], tage = (day(z.d) - day(a.d)) / 864e5;
    if (tage < 7) return;
    r.push((z.b / a.b - 1) * 28 / tage);
  });
  return r.length ? { v: r.reduce((x, y) => x + y, 0) / r.length * 100, n: r.length } : null;
}
function kennzahlen() {
  // drei Teilwerte: Kraft 40, Taille 35, Körperfett + FFMI 25 (zusammen 100); Bewertung je Teil 0 bis 1
  const w = D.profil.figur === 'w', g = D.profil.groesse;
  const t = letzter('taille'), kg = letzter('kg'), fe = letzter('fett'), fs = fettGeschaetzt();
  const fett = fe && (!fs || fe.d >= fs.d) ? fe : fs;
  const kr = kraftTrend();
  const whtr = t ? t.v / (g * 100) : null;
  const ffmi = fett && kg ? kg.v * (1 - fett.v / 100) / (g * g) + 6.1 * (1.8 - g) : null;
  const rKraft = kr ? stufe(kr.v, [[-5, 0], [0, 0.4], [5, 0.8], [10, 1]]) : null;
  const rTaille = t ? stufe(whtr, [[0.45, 1], [0.5, 0.8], [0.55, 0.4], [0.6, 0]]) : null;
  const rFett = fett ? stufe(fett.v, w ? [[14, 0.6], [18, 1], [23, 1], [28, 0.8], [33, 0.4], [38, 0]] : [[6, 0.6], [10, 1], [15, 1], [20, 0.8], [25, 0.4], [30, 0]]) : null;
  const rFfmi = ffmi ? stufe(ffmi, w ? [[13, 0], [18, 1]] : [[16, 0], [22, 1]]) : null;
  const rKoerper = rFett == null ? null : rFfmi == null ? rFett : (rFett + rFfmi) / 2;
  const komma = (x, n) => x.toFixed(n).replace('.', ',');
  const teile = [
    { k: 'kraft', name: 'Kraft', max: 40, r: rKraft, wert: kr ? (kr.v >= 0 ? '+' : '−') + Math.abs(Math.round(kr.v)) + ' %' : null, info: 'Maximalkraft in 4 Wochen' },
    { k: 'taille', name: 'Taille', max: 35, r: rTaille, wert: t ? komma(whtr, 2) : null, info: 'Taille ÷ Größe, Ziel unter 0,50' },
    { k: 'koerper', name: 'Fett + Muskeln', max: 25, r: rKoerper,
      wert: fett ? (fett.geschaetzt ? '≈ ' : '') + Math.round(fett.v) + ' %' + (ffmi ? ' · ' + komma(ffmi, 1) : '') : null,
      info: 'Körperfett (Ziel ' + (w ? '18 bis 23' : '10 bis 15') + ' %) und FFMI, fettfreie Masse je Größe (Ziel ' + (w ? '18' : '22') + ')' }
  ].map((x) => Object.assign(x, { punkte: x.r == null ? null : Math.round(x.r * x.max) }));
  const da = teile.filter((x) => x.punkte != null), maxDa = da.reduce((a, x) => a + x.max, 0);
  const gesamt = da.length ? Math.round(da.reduce((a, x) => a + x.punkte, 0) / maxDa * 100) : null;
  return { gesamt, n: da.length, von: teile.length, teile, fettGeschaetzt: !!(fett && fett.geschaetzt), fett: fett ? fett.v : null, ffmi };
}
function masseSetzen(feld, v) {
  const k = heuteKey();
  D.masse = D.masse || [];
  let e = D.masse.find((x) => x.d === k);
  if (!e) { e = { d: k }; D.masse.push(e); D.masse.sort((a, b) => (a.d < b.d ? -1 : 1)); }
  e[feld] = v;
  speichern();
  neu();
}

const api = {
  daten: () => D,
  koerper, konstanz, coach, aktivitaet, rekordeIn, kennzahlen, masseSetzen,
  mass: (feld) => letzter(feld), fettGeschaetzt,
  heute, kalender, verlauf, naechstes, planSetzen, coachPlan, testplan,
  uebungen: UEBUNGEN, aufwaermen: AUFWAERMEN,
  kgText,
  // Plan für heute (vor dem Start eine Vorschau, danach das laufende Training)
  plan,
  starten,
  aktuell: () => (D.laufend && D.laufend.d === heuteKey() ? D.laufend.cur || 0 : 0),
  waehlen: (i) => { const p = starten(); p.cur = i; speichern(); },
  reihenfolge: (ids) => { const p = starten(); p.order = ids.filter((id) => p.ex[id]); speichern(); neu(); },
  uebung,
  satz: (i, s) => aendern(i, (x) => { x.saetze.push({ wdh: s.wdh, kg: s.kg }); }),
  pause: (i, bis) => aendern(i, (x) => { x.pauseBis = bis; }),
  fertig: (i, ja) => aendern(i, (x, p) => { x.fertig = ja; x.pauseBis = 0; if (ja && i === p.cur && i < p.order.length - 1) p.cur = i + 1; }),
  zuruecksetzen: (i) => aendern(i, (x) => { x.saetze = []; x.fertig = false; x.e = null; x.pauseBis = 0; }),
  gefuehl: (i, e) => aendern(i, (x) => { x.e = e; }),
  anpassen: (i, patch) => aendern(i, (x) => { Object.assign(x, patch); if (patch.saetze && patch.saetze.length >= x.ziel.saetze) x.fertig = true; }),
  // Training abschließen
  abschliessen: (extra) => {
    const p = D.laufend;
    if (!p) return null;
    const ex = p.order.map((id) => Object.assign({ id }, p.ex[id])).filter((x) => x.saetze.length).map(saeubern);
    const e = Object.assign({ d: p.d, titel: p.titel, start: p.start, ende: Date.now(), ex }, extra || {});
    D.einheiten.push(e);
    D.laufend = null;
    speichern();
    return e;
  },
  abbrechen: () => { D.laufend = null; speichern(); },
  // Rekord: mehr Gewicht als je zuvor bei mindestens gleich vielen Wiederholungen
  rekord: (id, saetze, vorD) => {
    let best = null;
    D.einheiten.forEach((e) => { if (e.d >= vorD) return; (e.ex || []).forEach((x) => { if (x.id !== id) return; x.saetze.forEach((s) => { if (!best || s.kg > best.kg || (s.kg === best.kg && s.wdh > best.wdh)) best = s; }); }); });
    const top = saetze.reduce((a, s) => (!a || s.kg > a.kg || (s.kg === a.kg && s.wdh > a.wdh) ? s : a), null);
    if (!best || !top) return null;
    return top.kg > best.kg || (top.kg === best.kg && top.wdh > best.wdh) ? best : null;
  },
  // ---------- Profil, Gewicht, Einstellungen ----------
  profil: () => D.profil,
  profilSetzen: (patch) => { Object.assign(D.profil, patch); if (patch.tage) planPruefen(); speichern(); neu(); },
  gewicht: () => D.gewicht,
  gewichtSetzen: (kg) => {
    const k = heuteKey();
    D.gewicht = D.gewicht.filter((x) => x.d !== k).concat([{ d: k, kg }]).sort((a, b) => (a.d < b.d ? -1 : 1));
    speichern();
  },
  geburtText: () => { const [y, m] = (D.profil.geburt || '').split('-').map(Number); return y ? MON[m - 1] + ' ' + y : '–'; },
  alter: () => { const [y, m] = (D.profil.geburt || '').split('-').map(Number); if (!y) return null; const n = new Date(); return n.getFullYear() - y - (n.getMonth() + 1 < m ? 1 : 0); },
  // ---------- Sichern und Umziehen ----------
  export: () => JSON.stringify(Object.assign({ app: 'Training', exportiert: new Date().toISOString() }, D), null, 1),
  import: (txt) => {
    const x = JSON.parse(txt);
    if (!x || x.v !== V || !Array.isArray(x.einheiten)) throw new Error('Keine Trainingsdaten');
    delete x.app; delete x.exportiert;
    D = Object.assign(frisch(), x, { profil: Object.assign(frisch().profil, x.profil) });
    planPruefen();
    speichern('ersetzen');
    neu();
    return D.einheiten.length;
  },
  allesLoeschen: () => { D = frisch(); planPruefen(); speichern('ersetzen'); neu(); },
  // Stand vom Server übernehmen (neues Gerät, Wiederherstellen); der Plan bleibt der vom Server
  vomServer: (x) => {
    if (!x || !Array.isArray(x.einheiten)) return;
    const plan = D.coach;
    D = Object.assign(frisch(), x, { v: V, profil: Object.assign(frisch().profil, x.profil), coach: plan, laufend: x.laufend || D.laufend || null });
    planPruefen();
    speichern('server');
    neu();
  },
  beiAenderung: (f) => horcher.push(f),
  // ---------- Check-in ----------
  checkin: (a) => {
    const k = heuteKey();
    D.checkins = (D.checkins || []).filter((c) => c.d !== k).concat([Object.assign({ d: k, zeit: new Date().toISOString() }, a)]);
    if (a.kg) D.gewicht = D.gewicht.filter((x) => x.d !== k).concat([{ d: k, kg: a.kg }]).sort((x, y) => (x.d < y.d ? -1 : 1));
    speichern();
    neu();
  },
  checkinHeute: () => (D.checkins || []).some((c) => c.d === heuteKey()),
  key, day, plus, WD, WDL, MON, dauerMin, istTag, einheitAm
};

planPruefen();
window.__fit = api;
export default api;
