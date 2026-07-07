// =============================================================================
// PERFIL — nivel, estadísticas, récords, insignias, respaldo
// =============================================================================

import { getState, exportBackup, importBackup } from '../storage.js';
import { levelInfo, BADGES } from '../gamification.js';
import { globalAccuracy, crownCount } from '../stats.js';
import { go } from '../app.js';

export function render(root) {
  const s = getState();
  const lvl = levelInfo(s.profile.xp);
  const acc = Math.round(globalAccuracy() * 100);

  const records = [
    ['sprint60', 'Sprint 60 s'], ['sprint90', 'Sprint 90 s'], ['sprint120', 'Sprint 120 s']
  ].filter(([k]) => s.records[k]);

  root.innerHTML = `
    <div class="eyebrow">Perfil</div>
    <h1 style="margin-bottom:18px">Erick</h1>

    <div class="card level-card">
      <div class="level-name">Nivel ${lvl.index} · ${lvl.name}</div>
      <div class="level-sub">${lvl.next ? `${lvl.next.xp - s.profile.xp} XP para «${lvl.next.name}»` : 'Nivel máximo alcanzado'}</div>
      <div class="xp-bar"><div class="fill" style="width:${Math.round(lvl.progress * 100)}%"></div></div>
      <div class="xp-caption"><span class="num">${s.profile.xp.toLocaleString('es-MX')} XP</span>${lvl.next ? `<span class="num">${lvl.next.xp.toLocaleString('es-MX')} XP</span>` : ''}</div>
    </div>

    <div class="stats-grid">
      <div class="card stat-card"><div class="v num">${s.profile.streak}</div><div class="k">racha (días) · ${s.profile.freezes} protector${s.profile.freezes !== 1 ? 'es' : ''}</div></div>
      <div class="card stat-card"><div class="v num">${s.totals.exercises.toLocaleString('es-MX')}</div><div class="k">operaciones resueltas</div></div>
      <div class="card stat-card"><div class="v num">${acc}%</div><div class="k">precisión global</div></div>
      <div class="card stat-card"><div class="v num">${crownCount()}</div><div class="k">coronas</div></div>
    </div>

    ${records.length ? `
      <div class="eyebrow section-label">Récords</div>
      <div class="stats-grid">
        ${records.map(([k, name]) => `
          <div class="card stat-card"><div class="v num">${s.records[k]}</div><div class="k">${name}</div></div>`).join('')}
      </div>` : ''}

    <div class="eyebrow section-label">Insignias</div>
    <div class="badge-grid">
      ${BADGES.map(b => `
        <div class="badge ${s.badges.includes(b.id) ? 'earned' : ''}" title="${b.desc}">
          <div class="badge-icon">${b.icon}</div>
          <div class="badge-name">${b.name}</div>
        </div>`).join('')}
    </div>

    <div class="profile-actions">
      <button class="btn btn-secondary" id="btn-export">Exportar respaldo</button>
      <button class="btn btn-secondary" id="btn-import">Importar</button>
    </div>
    <input type="file" id="import-file" accept="application/json" class="hidden">
    <div class="version-tag">Numen v1 · hecho para entrenar la mente</div>
  `;

  root.querySelector('#btn-export').addEventListener('click', exportBackup);

  const fileInput = root.querySelector('#import-file');
  root.querySelector('#btn-import').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackup(reader.result);
        alert('Respaldo importado. Tu progreso fue restaurado.');
        go('profile');
      } catch (e) {
        alert('No se pudo importar: ' + e.message);
      }
    };
    reader.readAsText(file);
  });
}
