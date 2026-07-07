// =============================================================================
// MAPA / CAMINO — unidades y habilidades con su estado y panel de detalle
// =============================================================================

import { getState } from '../storage.js';
import { UNITS, skillStatus, isUnitUnlocked } from '../curriculum.js';
import { skillStats, unitProgress } from '../stats.js';
import { CROWN, LOCK } from './icons.js';
import { go } from '../app.js';

export function render(root) {
  const state = getState();

  root.innerHTML = `
    <div class="eyebrow">Tu camino</div>
    <h1 style="margin-bottom:20px">Camino</h1>
    ${UNITS.map((unit, ui) => {
      const unlocked = isUnitUnlocked(ui, state);
      const prog = unitProgress(unit.id);
      return `
        <section class="unit-block ${unlocked ? '' : 'locked'}">
          <div class="unit-head">
            <h2>${unit.symbol} &nbsp;${unit.name}</h2>
            <span class="unit-progress num">${prog.done}/${prog.total}</span>
          </div>
          <div class="skill-row">
            ${unit.skills.map(sk => {
              const st = skillStatus(sk.id, state);
              const icon = st === 'locked' ? LOCK : unit.symbol;
              return `
                <button class="skill-node ${st}" data-skill="${sk.id}" ${st === 'locked' ? 'disabled' : ''}>
                  <span class="bubble">${icon}
                    ${st === 'mastered' ? `<span class="crown">${CROWN}</span>` : ''}
                  </span>
                  <span class="skill-name">${sk.name}</span>
                </button>`;
            }).join('')}
          </div>
        </section>`;
    }).join('')}
  `;

  root.querySelectorAll('.skill-node:not([disabled])').forEach(node => {
    node.addEventListener('click', () => showSkillSheet(node.dataset.skill));
  });
}

function showSkillSheet(skillId) {
  const state = getState();
  const unit = UNITS.find(u => u.skills.some(s => s.id === skillId));
  const skill = unit.skills.find(s => s.id === skillId);
  const st = skillStatus(skillId, state);
  const stats = skillStats(skillId);

  const statusTxt = { available: 'Disponible', proficient: 'Dominada', mastered: 'Coronada' }[st];

  const backdrop = document.createElement('div');
  backdrop.className = 'sheet-backdrop';
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  sheet.innerHTML = `
    <div class="grabber"></div>
    <div class="eyebrow" style="margin-bottom:4px">${unit.name} · ${statusTxt}</div>
    <h2>${skill.name}</h2>
    <p class="sheet-desc">${skill.desc}</p>
    ${stats ? `
      <div class="sheet-stats">
        <div class="stat"><div class="v num">${Math.round(stats.recentAccuracy * 100)}%</div><div class="k">precisión reciente</div></div>
        <div class="stat"><div class="v num">${stats.avgSeconds.toFixed(1)}s</div><div class="k">por ejercicio</div></div>
        <div class="stat"><div class="v num">${stats.attempts}</div><div class="k">intentos</div></div>
      </div>` : ''}
    <div class="sheet-actions">
      <button class="btn btn-secondary" id="sheet-lesson">Lección</button>
      <button class="btn btn-primary" id="sheet-practice">Practicar</button>
    </div>
  `;
  const close = () => { backdrop.remove(); sheet.remove(); };
  backdrop.addEventListener('click', close);
  sheet.querySelector('#sheet-lesson').addEventListener('click', () => { close(); go('lesson', { skillId }); });
  sheet.querySelector('#sheet-practice').addEventListener('click', () => { close(); go('game', { mode: 'practice', skillId }); });
  document.body.append(backdrop, sheet);
}
