// =============================================================================
// STORAGE — estado único versionado en localStorage
// =============================================================================

const KEY = 'numen_v1';

export function todayStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState() {
  return {
    version: 1,
    createdAt: todayStr(),
    onboarded: false,
    profile: {
      xp: 0,
      streak: 0,
      freezes: 0,
      lastActiveDay: null,
      lastFreezeStreak: 0
    },
    skills: {},          // id → { attempts:[{c,t}], proficient, mastered, srs }
    dailies: {},         // 'YYYY-MM-DD' → { score, total }
    records: {},         // 'sprint60' → mejor puntaje
    badges: [],
    totals: { exercises: 0, correct: 0, sessions: 0, timeMs: 0 },
    history: []          // [{ day, xp, exercises, correct }]
  };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1) return parsed;
    }
  } catch (e) { /* estado corrupto: empezar limpio */ }
  return defaultState();
}

export function getState() { return state; }

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* sin espacio */ }
}

// Estado de una habilidad (lo crea si no existe)
export function skillState(id) {
  if (!state.skills[id]) {
    state.skills[id] = { attempts: [], proficient: false, mastered: false, srs: null };
  }
  return state.skills[id];
}

// Agrega la actividad del día al historial (para gráficas futuras)
export function logToHistory(xp, exercises, correct) {
  const day = todayStr();
  let entry = state.history.find(h => h.day === day);
  if (!entry) { entry = { day, xp: 0, exercises: 0, correct: 0 }; state.history.push(entry); }
  entry.xp += xp; entry.exercises += exercises; entry.correct += correct;
  if (state.history.length > 400) state.history = state.history.slice(-400);
}

// --- Respaldo -----------------------------------------------------------------

export function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `numen-respaldo-${todayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importBackup(json) {
  const parsed = JSON.parse(json);
  if (!parsed || parsed.version !== 1 || !parsed.profile || !parsed.skills) {
    throw new Error('El archivo no es un respaldo válido de Numen.');
  }
  state = parsed;
  save();
}
