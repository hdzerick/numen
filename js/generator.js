// =============================================================================
// GENERADORES — un generador paramétrico por habilidad.
// Devuelven { q, a, choices?, long? }:
//   q: texto del ejercicio · a: respuesta entera · choices: opciones (choice)
//   long: true si la pregunta es texto largo (fuente más chica)
// Todos aceptan rng (0..1) para que el reto diario sea determinista.
// =============================================================================

function ri(rng, min, max) { return Math.floor(rng() * (max - min + 1)) + min; }
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

// Baraja opciones y garantiza que sean únicas y contengan la respuesta
function mkChoices(rng, answer, distractors) {
  const set = [answer];
  for (const d of distractors) {
    if (d > 0 && !set.includes(d) && set.length < 4) set.push(d);
  }
  let guard = 0;
  while (set.length < 4 && guard++ < 50) {
    const jitter = answer + ri(rng, 1, Math.max(4, Math.round(answer * 0.4))) * pick(rng, [-1, 1]);
    if (jitter > 0 && !set.includes(jitter)) set.push(jitter);
  }
  // Barajar (Fisher-Yates con rng)
  for (let i = set.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [set[i], set[j]] = [set[j], set[i]];
  }
  return set;
}

export const GENERATORS = {
  // --- SUMA ------------------------------------------------------------------
  suma_digitos(rng) {
    const a = ri(rng, 2, 9), b = ri(rng, 2, 9);
    return { q: `${a} + ${b}`, a: a + b };
  },
  suma_sin_acarreo(rng) {
    const u1 = ri(rng, 1, 8), u2 = ri(rng, 1, 9 - u1);
    const t1 = ri(rng, 1, 7), t2 = ri(rng, 1, 8 - t1);
    const a = t1 * 10 + u1, b = t2 * 10 + u2;
    return { q: `${a} + ${b}`, a: a + b };
  },
  suma_acarreo(rng) {
    const u1 = ri(rng, 3, 9), u2 = ri(rng, 10 - u1, 9);
    const t1 = ri(rng, 1, 7), t2 = ri(rng, 1, 8 - t1);
    const a = t1 * 10 + u1, b = t2 * 10 + u2;
    return { q: `${a} + ${b}`, a: a + b };
  },
  suma_izquierda(rng) {
    const a = ri(rng, 25, 89), b = ri(rng, 25, 89);
    return { q: `${a} + ${b}`, a: a + b };
  },
  suma_compensar(rng) {
    const b = ri(rng, 2, 8) * 10 - ri(rng, 1, 2); // termina en 8 o 9
    const a = ri(rng, 23, 88);
    return { q: `${a} + ${b}`, a: a + b };
  },
  suma_tres(rng) {
    const a = ri(rng, 4, 19), c = ri(rng, 5, 25);
    const b = pick(rng, [10 - (a % 10), 20 - (a % 20)]) > 0 ? (10 - (a % 10) || ri(rng, 4, 16)) : ri(rng, 4, 16);
    return { q: `${a} + ${c} + ${b}`, a: a + b + c };
  },

  // --- RESTA -----------------------------------------------------------------
  resta_digitos(rng) {
    const b = ri(rng, 2, 9), a = b + ri(rng, 2, 9);
    return { q: `${a} − ${b}`, a: a - b };
  },
  resta_sin_acarreo(rng) {
    const ua = ri(rng, 3, 9), ub = ri(rng, 1, ua);
    const ta = ri(rng, 3, 9), tb = ri(rng, 1, ta - 1);
    const a = ta * 10 + ua, b = tb * 10 + ub;
    return { q: `${a} − ${b}`, a: a - b };
  },
  resta_acarreo(rng) {
    const ua = ri(rng, 0, 5), ub = ri(rng, ua + 1, 9);
    const ta = ri(rng, 3, 9), tb = ri(rng, 1, ta - 1);
    const a = ta * 10 + ua, b = tb * 10 + ub;
    return { q: `${a} − ${b}`, a: a - b };
  },
  resta_compensar(rng) {
    const b = ri(rng, 2, 7) * 10 - ri(rng, 1, 2); // termina en 8 o 9
    const a = ri(rng, b + 11, 99);
    return { q: `${a} − ${b}`, a: a - b };
  },
  resta_complemento(rng) {
    let n = ri(rng, 12, 88);
    if (n % 10 === 0) n += ri(rng, 1, 9);
    return { q: `¿Cuánto le falta a ${n} para llegar a 100?`, a: 100 - n, long: true };
  },

  // --- MULTIPLICACIÓN ----------------------------------------------------------
  mult_tablas_bajas(rng) {
    const a = ri(rng, 2, 5), b = ri(rng, 2, 9);
    return rng() < 0.5 ? { q: `${a} × ${b}`, a: a * b } : { q: `${b} × ${a}`, a: a * b };
  },
  mult_tablas_altas(rng) {
    const a = ri(rng, 6, 9), b = ri(rng, 2, 9);
    return rng() < 0.5 ? { q: `${a} × ${b}`, a: a * b } : { q: `${b} × ${a}`, a: a * b };
  },
  mult_10_100(rng) {
    const v = rng();
    if (v < 0.35) { const a = ri(rng, 3, 25); return { q: `${a} × 10`, a: a * 10 }; }
    if (v < 0.6) { const a = ri(rng, 2, 9); return { q: `${a} × 100`, a: a * 100 }; }
    const a = ri(rng, 3, 9), b = ri(rng, 2, 9) * 10;
    return { q: `${a} × ${b}`, a: a * b };
  },
  mult_trucos(rng) {
    const v = rng();
    if (v < 0.34) { const a = ri(rng, 12, 48); return { q: `${a} × 5`, a: a * 5 }; }
    if (v < 0.67) { const a = ri(rng, 6, 19); return { q: `${a} × 9`, a: a * 9 }; }
    // ×11 con suma de cifras < 10 (versión limpia del truco)
    let a = ri(rng, 12, 45);
    while (Math.floor(a / 10) + (a % 10) > 9) a = ri(rng, 12, 45);
    return { q: `${a} × 11`, a: a * 11 };
  },
  mult_1x2(rng) {
    const a = ri(rng, 3, 9), b = ri(rng, 12, 49);
    return { q: `${a} × ${b}`, a: a * b };
  },
  mult_duplicar(rng) {
    const v = rng();
    if (v < 0.4) { const a = ri(rng, 13, 48); return { q: `${a} × 2`, a: a * 2 }; }
    if (v < 0.7) { const a = ri(rng, 6, 24); return { q: `${a} × 4`, a: a * 4 }; }
    const a = ri(rng, 12, 48) * 2;
    return { q: `La mitad de ${a}`, a: a / 2, long: true };
  },

  // --- DIVISIÓN ----------------------------------------------------------------
  div_exacta(rng) {
    const b = ri(rng, 2, 9), q = ri(rng, 2, 9);
    return { q: `${b * q} ÷ ${b}`, a: q };
  },
  div_residuo(rng) {
    const d = ri(rng, 3, 9), q = ri(rng, 3, 9), r = ri(rng, 1, d - 1);
    const n = d * q + r;
    return rng() < 0.5
      ? { q: `Cociente de ${n} ÷ ${d}`, a: q, long: true }
      : { q: `Residuo de ${n} ÷ ${d}`, a: r, long: true };
  },
  div_5_10(rng) {
    if (rng() < 0.5) { const n = ri(rng, 3, 29) * 10; return { q: `${n} ÷ 10`, a: n / 10 }; }
    const n = ri(rng, 6, 40) * 5;
    return { q: `${n} ÷ 5`, a: n / 5 };
  },
  div_estimar(rng) {
    const d = ri(rng, 4, 9), q = ri(rng, 12, 40);
    const n = d * q + ri(rng, 1, 3) * pick(rng, [-1, 1]);
    const choices = mkChoices(rng, q, [
      Math.round(q * 0.5), Math.round(q * 1.7), q + 10, Math.max(2, q - 10)
    ]);
    return { q: `${n} ÷ ${d} ≈ ?`, a: q, choices };
  },

  // --- PORCENTAJES ---------------------------------------------------------------
  pct_10_1(rng) {
    if (rng() < 0.6) { const n = ri(rng, 4, 60) * 10; return { q: `10% de ${n}`, a: n / 10 }; }
    const n = ri(rng, 2, 90) * 100;
    return { q: `1% de ${n}`, a: n / 100 };
  },
  pct_50_25(rng) {
    const n = ri(rng, 6, 60) * 4;
    const p = pick(rng, [50, 25, 75]);
    return { q: `${p}% de ${n}`, a: n * p / 100 };
  },
  pct_combinar(rng) {
    const n = ri(rng, 3, 30) * 20;
    const p = pick(rng, [5, 15, 20, 30, 40]);
    return { q: `${p}% de ${n}`, a: n * p / 100 };
  },
  pct_descuento(rng) {
    const disc = pick(rng, [10, 20, 25, 50]);
    const p = ri(rng, 3, 25) * 20;
    return {
      q: `Un artículo cuesta $${p} y tiene ${disc}% de descuento. ¿Cuánto pagas?`,
      a: p - p * disc / 100, long: true
    };
  },
  pct_variacion(rng) {
    const p = pick(rng, [10, 20, 25, 50, 100]);
    const a0 = ri(rng, 1, 8) * (p === 25 ? 40 : 20);
    const b0 = a0 + a0 * p / 100;
    return {
      q: `Un valor pasa de ${a0} a ${b0}. ¿Qué % aumentó?`,
      a: p, long: true
    };
  },

  // --- ESTIMACIÓN ------------------------------------------------------------------
  est_redondeo(rng) {
    const a = ri(rng, 18, 79), b = ri(rng, 11, 49);
    const exact = a * b;
    const correct = Math.round(exact / 100) * 100;
    const choices = mkChoices(rng, correct, [
      Math.round(exact * 0.5 / 100) * 100,
      Math.round(exact * 1.8 / 100) * 100,
      Math.round(exact * 2.6 / 100) * 100
    ]);
    return { q: `${a} × ${b} ≈ ?`, a: correct, choices };
  },
  est_magnitud(rng) {
    const a = ri(rng, 21, 89), b = ri(rng, 110, 890);
    const exact = a * b;
    const pow = Math.pow(10, String(Math.round(exact)).length - 2);
    const correct = Math.round(exact / pow) * pow;
    const choices = mkChoices(rng, correct, [correct * 10, Math.round(correct / 10), correct * 5]);
    return { q: `${a} × ${b} está más cerca de…`, a: correct, choices, long: true };
  },
  est_razonable(rng) {
    const p1 = ri(rng, 15, 190), p2 = ri(rng, 15, 190), p3 = ri(rng, 15, 190);
    const exact = p1 + p2 + p3;
    const correct = Math.round(exact / 10) * 10;
    const choices = mkChoices(rng, correct, [
      correct + pick(rng, [60, 80, 100]),
      correct - pick(rng, [60, 80]),
      correct + pick(rng, [150, 200])
    ]);
    return { q: `Compras tres cosas: $${p1}, $${p2} y $${p3}. ¿Total aproximado?`, a: correct, choices, long: true };
  }
};

export function generate(skillId, rng = Math.random) {
  const gen = GENERATORS[skillId];
  if (!gen) throw new Error(`Sin generador para ${skillId}`);
  const ex = gen(rng);
  ex.skillId = skillId;
  return ex;
}
