import { html, render } from './vendor/htm-preact.js';
import fit from './store.js';
import Overview from './screens/Overview.js';
import Settings from './screens/Settings.js';
import Checkin from './screens/Checkin.js';
import Activity from './screens/Activity.js';
import Nutrition from './screens/Nutrition.js';
import Plan from './screens/Plan.js';
import Detail from './screens/Detail.js';
import Log from './screens/Log.js';
import Done from './screens/Done.js';

const ROUTES = { Overview, Settings, Checkin, Activity, Nutrition, Plan, Detail, Log, Done };
const TRAINING = ['Plan', 'Detail', 'Log'];
const root = document.getElementById('app');
let accent = localStorage.getItem('akzent') || 'Lime';
let depth = 0; // in-app steps, so a back arrow can go back to where you came from

const today = () => new Date().toDateString();
window.__fitApp = true;
// old keys from the click prototype; the store keeps the training now
['trainingSeit', 'fitSatz', 'pauseBis', 'erledigtAm'].forEach((k) => localStorage.removeItem(k));

function current() {
  const m = location.hash.match(/^#\/(\w+)/);
  return m && ROUTES[m[1]] ? m[1] : 'Overview';
}

// the running training (started with the first logged set) and its pause between sets
function trainingInfo() {
  const L = fit.daten().laufend;
  if (!L || !L.start || L.d !== fit.key(new Date())) return { seit: null, pauseBis: null };
  const pb = Math.max(0, ...L.order.map((id) => (!L.ex[id].fertig && L.ex[id].pauseBis) || 0));
  return { seit: String(L.start), pauseBis: pb ? String(pb) : null };
}

// Keep the screen on during a training (Home Screen web apps support this since iOS 18.4).
let wakeLock = null;
async function updateWakeLock(name) {
  const want = TRAINING.includes(name) && document.visibilityState === 'visible';
  try {
    if (want && !wakeLock && navigator.wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!want && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (err) {
    wakeLock = null;
  }
}

function draw() {
  const name = current();
  updateWakeLock(name);
  const Screen = ROUTES[name];
  const { seit, pauseBis } = trainingInfo();
  const running = seit && !TRAINING.includes(name) ? 'Läuft' : 'Nein';
  const checkin = localStorage.getItem('checkinAm') === today() ? 'Erledigt' : 'Offen';
  const heuteErledigt = fit.heute().st === 'erledigt' ? 'Ja' : 'Nein';
  // route parameters, e.g. #/Detail?u=2 (exercise 3 of today)
  const demo = Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));
  render(html`<${Screen} key=${location.hash || name} akzent=${accent} training=${running} trainingSeit=${seit} pauseBis=${pauseBis} checkin=${checkin} heuteErledigt=${heuteErledigt} ...${demo} />`, root);
}

window.__redraw = () => draw();
window.__setAccent = (a) => {
  accent = a;
  localStorage.setItem('akzent', a);
  draw();
};

// Links in the screens point at the canvas file names; map them to app routes.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const m = href.match(/R7S?_(\w+)\.dc\.html(\?[^#]*)?$/);
  if (m && ROUTES[m[1]]) {
    e.preventDefault();
    if (a.dataset.checkin === 'done') localStorage.setItem('checkinAm', today());
    const label = a.getAttribute('aria-label') || '';
    if ((label.startsWith('Zurück') || label === 'Schließen' || a.dataset.checkin === 'done') && depth > 0) {
      history.back();
    } else if (m[1] === current()) {
      // next exercise: replace the screen instead of stacking it, so back still leads to the plan
      location.replace('#/' + m[1] + (m[2] || ''));
    } else {
      depth += 1;
      location.hash = '#/' + m[1] + (m[2] || '');
    }
  } else if (href === '#' || href === '') {
    e.preventDefault();
  }
});

window.addEventListener('popstate', () => { if (depth > 0) depth -= 1; });
window.addEventListener('hashchange', draw);
document.addEventListener('visibilitychange', () => updateWakeLock(current()));
draw();
