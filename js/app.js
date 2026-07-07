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
// Jerarquía para decidir la dirección de la transición (adelante vs. atrás)
const DEPTH = { home: 0, map: 0, profile: 0, lesson: 1, game: 2, results: 3 };

const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
let currentView = null;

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

  // Dirección de la transición: hacia atrás si bajamos en la jerarquía
  const back = currentView !== null && (DEPTH[view] ?? 0) < (DEPTH[currentView] ?? 0);
  app.innerHTML = '';
  window.scrollTo(0, 0);
  mod.render(app, params);

  // Reinicia la animación de entrada de la vista
  app.classList.remove('view-enter');
  void app.offsetWidth;                       // fuerza reflow para reejecutar
  app.dataset.nav = back ? 'back' : 'forward';
  app.classList.add('view-enter');

  currentView = view;
}

// Feedback háptico sutil (solo donde el dispositivo lo soporta; iOS lo ignora
// en Safari, así que nunca molesta). Se usa en aciertos y acciones clave.
export function haptic(ms = 8) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}

// Cuenta ascendente de un número (para XP, precisión en resultados)
export function countUp(el, to, { duration = 700, suffix = '', decimals = 0 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = to.toFixed(decimals) + suffix;
    return;
  }
  const start = performance.now();
  const from = 0;
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);       // ease-out cúbico
    el.textContent = (from + (to - from) * eased).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = to.toFixed(decimals) + suffix;
  }
  requestAnimationFrame(tick);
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
