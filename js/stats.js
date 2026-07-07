// =============================================================================
// STATS — métricas derivadas para el perfil y el mapa
// =============================================================================

import { getState } from './storage.js';
import { UNITS } from './curriculum.js';

export function globalAccuracy() {
  const t = getState().totals;
  return t.exercises ? t.correct / t.exercises : 0;
}

export function skillStats(id) {
  const st = getState().skills[id];
  if (!st || !st.attempts.length) return null;
  const last10 = st.attempts.slice(-10);
  const hits = last10.reduce((n, a) => n + a.c, 0);
  const avgMs = last10.reduce((n, a) => n + a.t, 0) / last10.length;
  return {
    attempts: st.attempts.length,
    recentAccuracy: hits / last10.length,
    avgSeconds: avgMs / 1000
  };
}

export function unitProgress(unitId) {
  const unit = UNITS.find(u => u.id === unitId);
  const s = getState();
  const done = unit.skills.filter(sk => s.skills[sk.id] && s.skills[sk.id].proficient).length;
  return { done, total: unit.skills.length };
}

export function crownCount() {
  return Object.values(getState().skills).filter(s => s.mastered).length;
}
