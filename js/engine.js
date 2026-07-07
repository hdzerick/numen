// =============================================================================
// ENGINE — sesiones de juego, registro de intentos, maestría y cierre.
// Modos: guided (por tiempo), practice (10 de una habilidad), sprint (por
// segundos), precision (10, sin reloj), daily (10, semilla del día).
// =============================================================================

import { getState, save, skillState, logToHistory, todayStr } from './storage.js';
import { skillById, frontierSkill, proficientSkills, unlockedSkills } from './curriculum.js';
import { generate } from './generator.js';
import { initSrs, review, qualityFrom, dueSkills } from './srs.js';
import { markActivity, checkBadges, levelInfo } from './gamification.js';
import { buildDaily, markDailyDone } from './daily.js';

const XP = { correct: 10, speedBonus: 5, bonus: { guided: 20, practice: 10, sprint: 10, precision: 15, daily: 30 } };

export function createSession(opts) {
  const s = {
    mode: opts.mode,
    minutes: opts.minutes || 0,
    seconds: opts.seconds || 0,
    skillId: opts.skillId || null,
    fixed: null,
    count: opts.count || 10,
    idx: 0,
    results: [],
    xp: 0,
    startedAt: null,
    endsAt: null,
    introSkill: null
  };

  if (s.mode === 'daily') s.fixed = buildDaily();
  if (s.mode === 'precision') s.fixed = buildPrecision();

  // En sesión guiada, si la frontera es una habilidad casi nueva (<5 intentos),
  // se muestra su lección antes de empezar.
  if (s.mode === 'guided') {
    const f = frontierSkill(getState());
    if (f && skillState(f.id).attempts.length < 5) s.introSkill = f;
  }
  return s;
}

export function startClock(session) {
  session.startedAt = Date.now();
  if (session.mode === 'guided') session.endsAt = session.startedAt + session.minutes * 60000;
  if (session.mode === 'sprint') session.endsAt = session.startedAt + session.seconds * 1000;
}

export function timeLeft(session) {
  if (!session.endsAt) return null;
  return Math.max(0, session.endsAt - Date.now());
}

export function isOver(session) {
  if (session.fixed) return session.idx >= session.fixed.length;
  if (session.mode === 'practice') return session.idx >= session.count;
  if (session.endsAt) return Date.now() >= session.endsAt;
  return false;
}

// --- Selección de ejercicios ---------------------------------------------------

export function nextExercise(session) {
  if (session.fixed) return session.fixed[session.idx];
  if (session.mode === 'practice') return generate(session.skillId);
  if (session.mode === 'sprint') {
    const pool = unlockedSkills(getState());
    const sk = pool[Math.floor(Math.random() * pool.length)];
    return generate(sk.id);
  }
  // guided: interleaving ~40% SRS vencidos / ~40% frontera / ~20% dominadas
  const state = getState();
  const due = dueSkills(state);
  const frontier = frontierSkill(state);
  const prof = proficientSkills(state);
  const r = Math.random();
  let skill = null;
  if (r < 0.4 && due.length) skill = due[Math.floor(Math.random() * due.length)];
  else if (r < 0.8 && frontier) skill = frontier;
  else if (prof.length) skill = prof[Math.floor(Math.random() * prof.length)];
  if (!skill) skill = frontier || unlockedSkills(state)[0];
  return generate(skill.id);
}

function buildPrecision() {
  // 10 ejercicios de las habilidades más avanzadas disponibles
  const state = getState();
  const pool = unlockedSkills(state);
  const top = pool.slice(-4); // las 4 más recientes del camino
  const list = [];
  for (let i = 0; i < 10; i++) {
    const sk = top[Math.floor(Math.random() * top.length)];
    list.push(generate(sk.id));
  }
  return list;
}

// --- Registro de intentos ---------------------------------------------------------

export function submitAnswer(session, exercise, answer, ms) {
  const correct = Number(answer) === exercise.a;
  const skill = skillById(exercise.skillId);
  let xp = 0;
  if (correct) {
    xp = XP.correct + (ms <= skill.target * 1000 ? XP.speedBonus : 0);
  }
  session.xp += xp;
  session.results.push({ skillId: exercise.skillId, correct, ms, xp });
  session.idx += 1;

  recordAttempt(exercise.skillId, correct, ms);
  return { correct, answer: exercise.a, xp, tip: skill.lesson.tip };
}

function median(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function recordAttempt(skillId, correct, ms) {
  const st = skillState(skillId);
  const skill = skillById(skillId);
  st.attempts.push({ c: correct ? 1 : 0, t: ms });
  if (st.attempts.length > 30) st.attempts = st.attempts.slice(-30);

  const totals = getState().totals;
  totals.exercises += 1;
  if (correct) totals.correct += 1;
  totals.timeMs += ms;

  const last10 = st.attempts.slice(-10);
  if (last10.length >= 10) {
    const hits = last10.reduce((n, a) => n + a.c, 0);
    // Dominada: ≥8/10 en los últimos intentos (desbloquea la siguiente)
    if (!st.proficient && hits >= 8) st.proficient = true;
    // Coronada: ≥9/10 y mediana de tiempo dentro del objetivo → entra al SRS
    if (st.proficient && !st.mastered && hits >= 9 &&
        median(last10.map(a => a.t)) <= skill.target * 1000) {
      st.mastered = true;
      st.srs = initSrs();
      st.srs.due = todayStr(new Date(Date.now() + 86400000)); // primer repaso mañana
    }
  }
}

// --- Cierre de sesión ---------------------------------------------------------------

export function finishSession(session) {
  const state = getState();
  const total = session.results.length;
  const correct = session.results.filter(r => r.correct).length;

  // Bonus por completar
  const bonus = total > 0 ? (XP.bonus[session.mode] || 0) : 0;
  session.xp += bonus;

  const levelBefore = levelInfo(state.profile.xp).index;
  state.profile.xp += session.xp;
  const levelAfter = levelInfo(state.profile.xp);

  if (total > 0) state.totals.sessions += 1;

  // SRS: actualizar habilidades coronadas practicadas en esta sesión
  const bySkill = {};
  for (const r of session.results) {
    (bySkill[r.skillId] = bySkill[r.skillId] || []).push(r);
  }
  for (const [skillId, rs] of Object.entries(bySkill)) {
    const st = state.skills[skillId];
    if (st && st.mastered && st.srs && rs.length >= 2) {
      const acc = rs.filter(r => r.correct).length / rs.length;
      review(st.srs, qualityFrom(acc));
      if (acc < 0.5) st.mastered = false; // una coronada muy fallada pierde corona
    }
  }

  // Récords de sprint
  let newRecord = false;
  if (session.mode === 'sprint' && total > 0) {
    const key = `sprint${session.seconds}`;
    if (!state.records[key] || correct > state.records[key]) {
      state.records[key] = correct;
      newRecord = true;
    }
  }

  // Reto diario
  if (session.mode === 'daily' && total > 0) markDailyDone(correct, total);

  // Racha e insignias
  const streakInfo = total > 0 ? markActivity() : {};
  const newBadges = checkBadges({ mode: session.mode, correct, total });

  logToHistory(session.xp, total, correct);
  save();

  return {
    mode: session.mode,
    total, correct,
    accuracy: total ? correct / total : 0,
    xp: session.xp, bonus,
    streak: state.profile.streak,
    streakInfo,
    newBadges,
    newRecord,
    levelUp: levelAfter.index > levelBefore ? levelAfter : null
  };
}
