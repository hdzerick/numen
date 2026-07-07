// =============================================================================
// LECCIÓN — mini-lección de una habilidad (técnica + porqué + ejemplo)
// =============================================================================

import { skillById, unitById } from '../curriculum.js';
import { go } from '../app.js';

// params: { skillId, then } — `then` opcional: parámetros de sesión a iniciar al terminar
export function render(root, params) {
  const skill = skillById(params.skillId);
  const unit = unitById(skill.unitId);
  const l = skill.lesson;

  root.innerHTML = `
    <div style="padding-top:4dvh">
      <div class="eyebrow" style="margin-bottom:6px">${unit.name} · Mini-lección</div>
      <h1 style="margin-bottom:18px">${l.title}</h1>
      <div class="lesson-body">${l.html}</div>
      <div class="lesson-example">${l.example}</div>
      <div class="results-actions">
        <button class="btn btn-primary" id="lesson-go">Practicar ahora</button>
        <button class="btn btn-ghost" id="lesson-back">Volver</button>
      </div>
    </div>
  `;

  root.querySelector('#lesson-go').addEventListener('click', () => {
    go('game', params.then || { mode: 'practice', skillId: skill.id });
  });
  root.querySelector('#lesson-back').addEventListener('click', () => go(params.backTo || 'map'));
}
