// =============================================================================
// RETO DIARIO — 10 ejercicios generados con semilla = fecha. El mismo reto
// durante todo el día (estilo Wordle), sobre lo que ya tienes desbloqueado.
// =============================================================================

import { getState, save, todayStr } from './storage.js';
import { unlockedSkills } from './curriculum.js';
import { generate } from './generator.js';

// PRNG determinista (mulberry32)
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function buildDaily() {
  const rng = mulberry32(hashStr('numen-' + todayStr()));
  const pool = unlockedSkills(getState());
  const list = [];
  for (let i = 0; i < 10; i++) {
    const sk = pool[Math.floor(rng() * pool.length)];
    list.push(generate(sk.id, rng));
  }
  return list;
}

export function dailyDone() {
  return !!getState().dailies[todayStr()];
}

export function markDailyDone(score, total) {
  getState().dailies[todayStr()] = { score, total };
  save();
}
