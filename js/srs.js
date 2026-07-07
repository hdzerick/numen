// =============================================================================
// SRS — SM-2 simplificado por habilidad (mismo algoritmo que el proyecto de
// ajedrez de Erick). La calidad se deriva sola de la precisión de la sesión.
// =============================================================================

import { todayStr } from './storage.js';
import { SKILLS } from './curriculum.js';

function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return todayStr(d);
}

export function initSrs() {
  return { ef: 2.5, reps: 0, interval: 0, due: todayStr() };
}

// SM-2: quality 0-5. <3 reinicia; ≥3 espacia según el factor de facilidad.
export function review(srs, quality) {
  if (quality < 3) {
    srs.reps = 0;
    srs.interval = 1;
  } else {
    srs.reps += 1;
    if (srs.reps === 1) srs.interval = 1;
    else if (srs.reps === 2) srs.interval = 6;
    else srs.interval = Math.round(srs.interval * srs.ef);
  }
  srs.ef = Math.max(1.3, srs.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  srs.due = addDays(todayStr(), srs.interval);
  return srs;
}

// Deriva la calidad SM-2 de la precisión del bloque (sin calificación manual)
export function qualityFrom(accuracy) {
  if (accuracy >= 1) return 5;
  if (accuracy >= 0.9) return 4;
  if (accuracy >= 0.7) return 3;
  if (accuracy >= 0.5) return 2;
  return 1;
}

// Habilidades coronadas cuyo repaso vence hoy o antes
export function dueSkills(state) {
  const today = todayStr();
  return SKILLS.filter(s => {
    const st = state.skills[s.id];
    return st && st.mastered && st.srs && st.srs.due <= today;
  });
}
