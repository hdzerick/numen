// =============================================================================
// APP — arranque, router de vistas y barra de pestañas
// =============================================================================

import { getState, save } from './storage.js';
import * as home from './ui/home.js';
import * as map from './ui/map.js';
import * as lesson from './ui/lesson.js';
import * as game from './ui/game.js';
import * as results from './ui/results.js';
import * as profile from './ui/profile.js';

const VIEWS = { home, map, lesson, game, results, profile };
const TABS = ['home', 'map', 'profile'];       // vistas con barra inferior

const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');

export function go(view, params = {}) {
  const mod = VIEWS[view];
  if (!mod) return;

  // Limpiar hojas (bottom sheets) que hayan quedado abiertas
  document.querySelectorAll('.sheet, .sheet-backdrop').forEach(el => el.remove());

  const hasTabs = TABS.includes(view);
  tabbar.hidden = !hasTabs;
  app.classList.toggle('fullscreen', !hasTabs);
  tabbar.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === view));

  app.innerHTML = '';
  window.scrollTo(0, 0);
  mod.render(app, params);
}

tabbar.addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (tab) go(tab.dataset.tab);
});

// --- Onboarding (primera vez) --------------------------------------------------

function renderOnboarding() {
  tabbar.hidden = true;
  app.classList.add('fullscreen');
  app.innerHTML = `
    <div class="onboard">
      <div class="logo-mark">N</div>
      <h1>Numen</h1>
      <p>Unos minutos al día para recuperar tu cálculo mental. Sin castigos, sin ruido: técnica, práctica y constancia.</p>
      <button class="btn btn-primary" id="onboard-go" style="max-width:280px;margin:0 auto">Comenzar</button>
    </div>
  `;
  document.getElementById('onboard-go').addEventListener('click', () => {
    getState().onboarded = true;
    save();
    go('home');
  });
}

// --- Arranque -------------------------------------------------------------------

// El service worker solo se registra en producción (GitHub Pages); en
// localhost estorbaría al desarrollo sirviendo archivos viejos desde caché.
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
if ('serviceWorker' in navigator && !isLocal) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

if (getState().onboarded) go('home');
else renderOnboarding();
