// =============================================================================
// JUEGO — pantalla compartida por todos los modos.
// Teclado numérico propio (exactas) u opción múltiple (estimación).
// =============================================================================

import { skillById } from '../curriculum.js';
import { createSession, startClock, timeLeft, isOver, nextExercise, submitAnswer, finishSession } from '../engine.js';
import { go, haptic } from '../app.js';

let clockInterval = null;

export function render(root, params) {
  const session = createSession(params);

  // Si la sesión guiada introduce una habilidad nueva, primero su lección
  if (session.introSkill && !params.skipIntro) {
    go('lesson', {
      skillId: session.introSkill.id,
      backTo: 'home',
      then: { ...params, skipIntro: true }
    });
    return;
  }

  startClock(session);
  const fixedTotal = session.fixed ? session.fixed.length : (session.mode === 'practice' ? session.count : null);

  root.innerHTML = `
    <div class="game-screen">
      <header class="game-header">
        <button class="quit" id="game-quit" aria-label="Salir">×</button>
        <div class="meter"><div class="fill" id="meter-fill" style="width:0%"></div></div>
        <div class="clock num ${session.endsAt ? '' : 'hidden'}" id="game-clock"></div>
      </header>
      <div class="exercise-area" id="exercise-area"></div>
      <div id="input-area"></div>
      <div id="feedback-area"></div>
    </div>
  `;

  const els = {
    meter: root.querySelector('#meter-fill'),
    clock: root.querySelector('#game-clock'),
    exercise: root.querySelector('#exercise-area'),
    input: root.querySelector('#input-area'),
    feedback: root.querySelector('#feedback-area')
  };

  root.querySelector('#game-quit').addEventListener('click', () => endGame(session));

  if (session.endsAt) {
    updateClock(session, els);
    clockInterval = setInterval(() => updateClock(session, els), 250);
  }

  serveNext(session, els, fixedTotal);
}

function updateClock(session, els) {
  const ms = timeLeft(session);
  if (ms === null) return;
  const secs = Math.ceil(ms / 1000);
  els.clock.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  els.clock.classList.toggle('low', secs <= 10);
  if (session.mode === 'sprint' || session.mode === 'guided') {
    const totalMs = session.mode === 'sprint' ? session.seconds * 1000 : session.minutes * 60000;
    els.meter.style.width = `${(1 - ms / totalMs) * 100}%`;
  }
}

function serveNext(session, els, fixedTotal) {
  if (isOver(session)) { endGame(session); return; }

  const ex = nextExercise(session);
  const skill = skillById(ex.skillId);
  els.feedback.innerHTML = '';

  if (fixedTotal) {
    els.meter.style.width = `${(session.idx / fixedTotal) * 100}%`;
  }

  els.exercise.innerHTML = `
    <div class="exercise-skill">${skill.name}</div>
    <div class="exercise-q pulse ${ex.long ? 'long' : ''}">${ex.q}</div>
    ${ex.choices ? '' : '<div class="answer-display" id="answer-display">&nbsp;</div>'}
  `;

  const shownAt = Date.now();

  if (ex.choices) {
    els.input.innerHTML = `
      <div class="choices">
        ${ex.choices.map(c => `<button class="choice num" data-v="${c}">${c.toLocaleString('es-MX')}</button>`).join('')}
      </div>`;
    els.input.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.v);
        const res = submitAnswer(session, ex, val, Date.now() - shownAt);
        haptic(res.correct ? 8 : [10, 40, 10]);
        els.input.querySelectorAll('.choice').forEach(b => b.style.pointerEvents = 'none');
        btn.classList.add(res.correct ? 'picked-good' : 'picked-bad');
        if (!res.correct) {
          const good = [...els.input.querySelectorAll('.choice')].find(b => Number(b.dataset.v) === ex.a);
          if (good) good.classList.add('reveal-good');
        }
        showFeedback(session, els, res, () => serveNext(session, els, fixedTotal));
      });
    });
  } else {
    let buffer = '';
    els.input.innerHTML = `
      <div class="keypad">
        ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="key num" data-k="${n}">${n}</button>`).join('')}
        <button class="key key-del" data-k="del">⌫</button>
        <button class="key num" data-k="0">0</button>
        <button class="key key-ok" data-k="ok">✓</button>
      </div>`;
    const display = els.exercise.querySelector('#answer-display');

    els.input.querySelector('.keypad').addEventListener('click', e => {
      const key = e.target.closest('.key');
      if (!key) return;
      const k = key.dataset.k;
      if (k === 'del') buffer = buffer.slice(0, -1);
      else if (k === 'ok') {
        if (!buffer) return;
        els.input.querySelector('.keypad').style.pointerEvents = 'none';
        const res = submitAnswer(session, ex, Number(buffer), Date.now() - shownAt);
        haptic(res.correct ? 8 : [10, 40, 10]);
        showFeedback(session, els, res, () => serveNext(session, els, fixedTotal));
        return;
      } else if (buffer.length < 6) buffer += k;
      display.textContent = buffer || ' ';
      display.classList.toggle('filled', buffer.length > 0);
    });
  }
}

function showFeedback(session, els, res, next) {
  if (res.correct) {
    const fast = res.xp >= 15;
    els.feedback.innerHTML = `
      <div class="feedback good">
        <span class="fb-check"><svg viewBox="0 0 24 24"><path d="M4 12.5 10 18 20 6"/></svg></span>
        <span class="fb-title">${fast ? '¡Rápido y correcto!' : 'Correcto'}</span>
      </div>`;
    setTimeout(next, fast ? 720 : 640);
  } else {
    els.feedback.innerHTML = `
      <div class="feedback bad">
        <div class="fb-title">La respuesta era ${res.answer.toLocaleString('es-MX')}</div>
        <div class="fb-tip">${res.tip}</div>
        <button class="btn" id="fb-next">Continuar</button>
      </div>`;
    els.feedback.querySelector('#fb-next').addEventListener('click', next);
  }
}

function endGame(session) {
  if (clockInterval) { clearInterval(clockInterval); clockInterval = null; }
  if (session.results.length === 0) { go('home'); return; }
  const summary = finishSession(session);
  go('results', summary);
}
