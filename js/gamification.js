// =============================================================================
// GAMIFICACIÓN — racha con protector, XP/niveles, insignias. Sin castigos.
// =============================================================================

import { getState, todayStr } from './storage.js';
import { UNITS } from './curriculum.js';

// --- Niveles -------------------------------------------------------------------

export const LEVELS = [
  { xp: 0, name: 'Aprendiz' },
  { xp: 300, name: 'Calculista' },
  { xp: 800, name: 'Contador mental' },
  { xp: 1600, name: 'Numerario' },
  { xp: 2800, name: 'Aritmético' },
  { xp: 4500, name: 'Estratega' },
  { xp: 7000, name: 'Virtuoso' },
  { xp: 10000, name: 'Maestro mental' },
  { xp: 14000, name: 'Numen' }
];

export function levelInfo(xp) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) idx = i;
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1] || null;
  return {
    index: idx + 1,
    name: cur.name,
    next,
    progress: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1
  };
}

// --- Racha -----------------------------------------------------------------------
// Cuenta al completar cualquier sesión. Protector: se gana 1 cada 7 días de
// racha (máx. 2 guardados) y cubre automáticamente 1 día perdido.

function dayDiff(a, b) {
  return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
}

export function markActivity() {
  const p = getState().profile;
  const today = todayStr();
  const result = { extended: false, freezeUsed: false, reset: false, freezeEarned: false };

  if (p.lastActiveDay === today) return result;

  if (!p.lastActiveDay) {
    p.streak = 1;
  } else {
    const gap = dayDiff(p.lastActiveDay, today);
    if (gap === 1) {
      p.streak += 1;
    } else if (gap === 2 && p.freezes > 0) {
      p.freezes -= 1;
      p.streak += 1;
      result.freezeUsed = true;
    } else {
      if (p.streak > 1) result.reset = true;
      p.streak = 1;
      p.lastFreezeStreak = 0;
    }
  }
  p.lastActiveDay = today;
  result.extended = true;

  // Ganar protector cada 7 días de racha (máx 2)
  if (p.streak > 0 && p.streak % 7 === 0 && p.streak !== p.lastFreezeStreak && p.freezes < 2) {
    p.freezes += 1;
    p.lastFreezeStreak = p.streak;
    result.freezeEarned = true;
  }
  return result;
}

// ¿La racha sigue viva hoy? (para pintarla apagada si aún no entrenas)
export function streakAlive() {
  const p = getState().profile;
  if (!p.lastActiveDay) return false;
  const gap = dayDiff(p.lastActiveDay, todayStr());
  return gap === 0;
}

// --- Insignias --------------------------------------------------------------------

export const BADGES = [
  { id: 'primera_sesion', icon: '🌱', name: 'Primer paso', desc: 'Completa tu primera sesión' },
  { id: 'racha_7', icon: '🔥', name: 'Semana en llamas', desc: 'Racha de 7 días' },
  { id: 'racha_30', icon: '☄️', name: 'Imparable', desc: 'Racha de 30 días' },
  { id: 'ops_100', icon: '💯', name: 'Centenario', desc: '100 operaciones resueltas' },
  { id: 'ops_1000', icon: '🧮', name: 'Millar mental', desc: '1,000 operaciones resueltas' },
  { id: 'corona_1', icon: '👑', name: 'Primera corona', desc: 'Corona tu primera habilidad' },
  { id: 'unidad_1', icon: '🏛️', name: 'Cimientos', desc: 'Domina una unidad completa' },
  { id: 'sprint_20', icon: '⚡', name: 'Relámpago', desc: '20 aciertos en un sprint' },
  { id: 'sprint_30', icon: '🌪️', name: 'Huracán', desc: '30 aciertos en un sprint' },
  { id: 'reto_7', icon: '📅', name: 'Ritual diario', desc: 'Completa 7 retos diarios' },
  { id: 'perfecta', icon: '🎯', name: 'Precisión pura', desc: '10/10 en modo precisión' },
  { id: 'nivel_5', icon: '🎓', name: 'Aritmético', desc: 'Alcanza el nivel 5' }
];

// Revisa condiciones y otorga nuevas insignias. Devuelve las recién ganadas.
export function checkBadges(ctx = {}) {
  const s = getState();
  const has = id => s.badges.includes(id);
  const earned = [];
  const grant = id => { if (!has(id)) { s.badges.push(id); earned.push(BADGES.find(b => b.id === id)); } };

  if (s.totals.sessions >= 1) grant('primera_sesion');
  if (s.profile.streak >= 7) grant('racha_7');
  if (s.profile.streak >= 30) grant('racha_30');
  if (s.totals.exercises >= 100) grant('ops_100');
  if (s.totals.exercises >= 1000) grant('ops_1000');

  const masteredCount = Object.values(s.skills).filter(k => k.mastered).length;
  if (masteredCount >= 1) grant('corona_1');

  const unitDone = UNITS.some(u => u.skills.every(sk => s.skills[sk.id] && s.skills[sk.id].proficient));
  if (unitDone) grant('unidad_1');

  if (ctx.mode === 'sprint' && ctx.correct >= 20) grant('sprint_20');
  if (ctx.mode === 'sprint' && ctx.correct >= 30) grant('sprint_30');
  if (Object.keys(s.dailies).length >= 7) grant('reto_7');
  if (ctx.mode === 'precision' && ctx.correct === 10 && ctx.total === 10) grant('perfecta');
  if (levelInfo(s.profile.xp).index >= 5) grant('nivel_5');

  return earned;
}
