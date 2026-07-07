// =============================================================================
// HOME — saludo, racha, reto diario, sesión guiada por tiempo, modos extra
// =============================================================================

import { getState } from '../storage.js';
import { streakAlive } from '../gamification.js';
import { dailyDone } from '../daily.js';
import { dueSkills } from '../srs.js';
import { frontierSkill } from '../curriculum.js';
import { FLAME, CHECK } from './icons.js';
import { go } from '../app.js';

let chosenMinutes = 10;

export function render(root) {
  const s = getState();
  const hour = new Date().getHours();
  const saludo = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
  const alive = streakAlive();
  const done = dailyDone();
  const due = dueSkills(s).length;
  const frontier = frontierSkill(s);

  const focoTxt = due > 0
    ? `Hoy tocan ${due} repaso${due > 1 ? 's' : ''} y avanzar en ${frontier ? '«' + frontier.name + '»' : 'tu camino'}.`
    : frontier
      ? `Tu foco de hoy: <strong>${frontier.name}</strong>.`
      : 'Camino completo. Mantén tus coronas brillando.';

  root.innerHTML = `
    <header class="home-header">
      <div>
        <div class="eyebrow">Numen</div>
        <h1 class="greeting">${saludo}, Erick</h1>
      </div>
      <div class="streak-pill ${alive ? '' : 'off'}" aria-label="Racha">
        ${FLAME}<span class="num">${s.profile.streak}</span>
      </div>
    </header>

    <div class="stagger">
    <p class="sub-greeting">${focoTxt}</p>

    <button class="card daily-card ${done ? 'done' : ''}" id="btn-daily">
      <div class="daily-icon">${done ? CHECK : '≟'}</div>
      <div class="daily-text">
        <div class="daily-title">Reto del día</div>
        <div class="daily-sub">${done
          ? `Completado · ${s.dailies[Object.keys(s.dailies).sort().pop()].score}/10 aciertos`
          : '10 ejercicios · el mismo reto todo el día'}</div>
      </div>
      <div class="chevron">›</div>
    </button>

    <div class="eyebrow section-label">Sesión de hoy</div>
    <div class="duration-picker" id="duration-picker">
      ${[5, 10, 15].map(m => `
        <button class="duration-chip ${m === chosenMinutes ? 'active' : ''}" data-min="${m}">${m} min</button>
      `).join('')}
    </div>
    <button class="btn btn-primary" id="btn-guided">Entrenar</button>

    <div class="eyebrow section-label">Modos rápidos</div>
    <div class="mode-grid">
      <button class="card mode-card" id="btn-sprint">
        <span class="mode-name">Sprint</span>
        <span class="mode-sub">Máximo de aciertos contra el reloj</span>
      </button>
      <button class="card mode-card" id="btn-precision">
        <span class="mode-name">Precisión</span>
        <span class="mode-sub">10 ejercicios, sin prisa, puntería fina</span>
      </button>
    </div>
    </div>
  `;

  root.querySelector('#duration-picker').addEventListener('click', e => {
    const chip = e.target.closest('.duration-chip');
    if (!chip) return;
    chosenMinutes = Number(chip.dataset.min);
    root.querySelectorAll('.duration-chip').forEach(c => c.classList.toggle('active', c === chip));
  });

  root.querySelector('#btn-guided').addEventListener('click', () => go('game', { mode: 'guided', minutes: chosenMinutes }));
  root.querySelector('#btn-daily').addEventListener('click', () => {
    if (dailyDone()) return;
    go('game', { mode: 'daily' });
  });
  root.querySelector('#btn-precision').addEventListener('click', () => go('game', { mode: 'precision' }));
  root.querySelector('#btn-sprint').addEventListener('click', () => showSprintSheet(root));
}

function showSprintSheet(root) {
  const backdrop = document.createElement('div');
  backdrop.className = 'sheet-backdrop';
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  sheet.innerHTML = `
    <div class="grabber"></div>
    <h2>Sprint</h2>
    <p class="sheet-desc">Resuelve el máximo de operaciones antes de que acabe el tiempo. Solo cuenta lo que ya desbloqueaste.</p>
    <div class="duration-picker">
      <button class="duration-chip" data-s="60">60 s</button>
      <button class="duration-chip active" data-s="90">90 s</button>
      <button class="duration-chip" data-s="120">120 s</button>
    </div>
    <button class="btn btn-primary" id="sprint-go">Comenzar</button>
  `;
  let secs = 90;
  sheet.querySelector('.duration-picker').addEventListener('click', e => {
    const chip = e.target.closest('.duration-chip');
    if (!chip) return;
    secs = Number(chip.dataset.s);
    sheet.querySelectorAll('.duration-chip').forEach(c => c.classList.toggle('active', c === chip));
  });
  sheet.querySelector('#sprint-go').addEventListener('click', () => {
    backdrop.remove(); sheet.remove();
    go('game', { mode: 'sprint', seconds: secs });
  });
  backdrop.addEventListener('click', () => { backdrop.remove(); sheet.remove(); });
  document.body.append(backdrop, sheet);
}
