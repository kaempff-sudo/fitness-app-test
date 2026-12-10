import { html, render } from './vendor/htm-preact.js';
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
// Screens check this flag to keep the current exercise (sets done, running pause) when you leave and come back.
window.__fitApp = true;
const endTraining = () => ['trainingSeit', 'fitSatz', 'pauseBis'].forEach((k) => localStorage.removeItem(k));

function current() {
  const m = location.hash.match(/^#\/(\w+)/);
  return m && ROUTES[m[1]] ? m[1] : 'Overview';
}

// A started training stays "running" until the finish screen opens.
function trackTraining(name) {
  if (TRAINING.includes(name) && !localStorage.getItem('trainingSeit')) localStorage.setItem('trainingSeit', String(Date.now()));
  if (name === 'Done') { endTraining(); localStorage.setItem('erledigtAm', today()); }
  // forgotten trainings (older than 4 hours) do not count as running any more
  const seit = Number(localStorage.getItem('trainingSeit') || 0);
  if (seit && Date.now() - seit > 4 * 3600 * 1000 && !TRAINING.includes(name)) endTraining();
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
  trackTraining(name);
  updateWakeLock(name);
  const Screen = ROUTES[name];
  const seit = localStorage.getItem('trainingSeit');
  const running = seit && !TRAINING.includes(name) ? 'Läuft' : 'Nein';
  const checkin = localStorage.getItem('checkinAm') === today() ? 'Erledigt' : 'Offen';
  const heuteErledigt = localStorage.getItem('erledigtAm') === today() ? 'Ja' : 'Nein';
  const pauseBis = seit ? localStorage.getItem('pauseBis') : null;
  // demo states for checks, e.g. #/Overview?heute=Ruhetag
  const demo = Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));
  render(html`<${Screen} key=${name} akzent=${accent} training=${running} trainingSeit=${seit} pauseBis=${pauseBis} checkin=${checkin} heuteErledigt=${heuteErledigt} ...${demo} />`, root);
}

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
  const m = href.match(/R7S?_(\w+)\.dc\.html$/);
  if (m && ROUTES[m[1]]) {
    e.preventDefault();
    if (a.dataset.checkin === 'done') localStorage.setItem('checkinAm', today());
    const label = a.getAttribute('aria-label') || '';
    if ((label.startsWith('Zurück') || label === 'Schließen' || a.dataset.checkin === 'done') && depth > 0) {
      history.back();
    } else {
      depth += 1;
      location.hash = '#/' + m[1];
    }
  } else if (href === '#' || href === '') {
    e.preventDefault();
  }
});

window.addEventListener('popstate', () => { if (depth > 0) depth -= 1; });
window.addEventListener('hashchange', draw);
document.addEventListener('visibilitychange', () => updateWakeLock(current()));
draw();
