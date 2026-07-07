// =============================================================================
// RESULTADOS — resumen de sesión: aciertos, XP, racha, insignias, récords
// =============================================================================

import { go, countUp, haptic } from '../app.js';

const MODE_TITLES = {
  guided: 'Sesión completada', practice: 'Práctica completada', sprint: 'Sprint terminado',
  precision: 'Precisión completada', daily: 'Reto del día completado'
};

export function render(root, summary) {
  const pct = Math.round(summary.accuracy * 100);
  const perfect = summary.accuracy === 1 && summary.total >= 5;

  const notes = [];
  if (summary.streakInfo && summary.streakInfo.extended) {
    notes.push({ icon: '🔥', title: `Racha: ${summary.streak} día${summary.streak !== 1 ? 's' : ''}`, sub: summary.streakInfo.freezeUsed ? 'Un protector cubrió el día perdido' : 'La constancia es el método', gold: true });
  }
  if (summary.streakInfo && summary.streakInfo.freezeEarned) {
    notes.push({ icon: '🧊', title: 'Ganaste un protector de racha', sub: 'Cubre un día sin entrenar, automáticamente', gold: true });
  }
  if (summary.levelUp) {
    notes.push({ icon: '🎖️', title: `Nivel ${summary.levelUp.index}: ${summary.levelUp.name}`, sub: 'Subiste de nivel', gold: true });
  }
  if (summary.newRecord) {
    notes.push({ icon: '🏁', title: 'Nuevo récord de sprint', sub: `${summary.correct} aciertos`, gold: true });
  }
  for (const b of summary.newBadges || []) {
    notes.push({ icon: b.icon, title: `Insignia: ${b.name}`, sub: b.desc, gold: true });
  }

  const msg = pct >= 90 ? 'Trabajo impecable.'
    : pct >= 70 ? 'Buen ritmo. Los errores de hoy volverán como repaso: así se aprende.'
    : 'Cada error de hoy es una tarjeta de repaso mañana. Eso es entrenar.';

  root.innerHTML = `
    <div class="results-screen">
      <div class="results-emblem ${perfect ? 'perfect' : ''}">
        <svg viewBox="0 0 24 24"><path d="M4 12.5 10 18 20 6"/></svg>
      </div>
      <h1 class="results-title">${MODE_TITLES[summary.mode] || 'Sesión completada'}</h1>
      <p class="results-sub">${msg}</p>

      <div class="results-stats">
        <div class="card rstat"><div class="v num">${summary.correct}/${summary.total}</div><div class="k">aciertos</div></div>
        <div class="card rstat"><div class="v num ${pct >= 80 ? 'good' : ''}" data-count="${pct}" data-suffix="%">0%</div><div class="k">precisión</div></div>
        <div class="card rstat"><div class="v num xp" data-count="${summary.xp}" data-prefix="+">+0</div><div class="k">XP</div></div>
      </div>

      ${notes.map(n => `
        <div class="card result-note ${n.gold ? 'gold' : ''}">
          <div class="note-icon">${n.icon}</div>
          <div class="note-text"><strong>${n.title}</strong>${n.sub}</div>
        </div>`).join('')}

      <div class="results-actions">
        <button class="btn btn-primary" id="res-home">Continuar</button>
      </div>
    </div>
  `;

  root.querySelector('#res-home').addEventListener('click', () => go('home'));

  // Los números clave suben desde cero (percepción de logro)
  root.querySelectorAll('[data-count]').forEach(el => {
    const to = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = prefix + to + suffix; return;
    }
    const start = performance.now();
    (function tick(now) {
      const p = Math.min(1, (now - start) / 750);
      const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
      el.textContent = prefix + v + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  });

  // Un pulso háptico de celebración proporcional al desempeño
  if (perfect) haptic([12, 50, 12, 50, 20]);
  else if (summary.newBadges && summary.newBadges.length) haptic([10, 40, 15]);
  else haptic(10);
}
