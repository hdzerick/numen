// =============================================================================
// CURRÍCULO — unidades → habilidades → lecciones
// Cada habilidad: input ('keypad'|'choice'), target (segundos objetivo por
// ejercicio para coronarla) y una mini-lección con la técnica y su porqué.
// =============================================================================

export const UNITS = [
  {
    id: 'suma',
    name: 'Suma',
    symbol: '+',
    skills: [
      {
        id: 'suma_digitos', name: 'Dígitos', input: 'keypad', target: 4,
        desc: 'Sumas de un dígito: la base de todo.',
        lesson: {
          title: 'Los ladrillos de todo',
          html: '<p>Todo cálculo mental se apoya en las <strong>sumas de un dígito</strong>. No se calculan: se <strong>recuerdan</strong>. La meta es que 7 + 8 aparezca en tu mente sin pensar, como una palabra.</p><p>Truco de puente: si la suma pasa de 10, completa primero el 10.</p>',
          example: '7 + 8 → 7 + 3 = 10, y sobran 5 → <strong>15</strong>',
          tip: 'Completa primero el 10: 7+8 = (7+3)+5 = 15.'
        }
      },
      {
        id: 'suma_sin_acarreo', name: 'Sin acarreo', input: 'keypad', target: 7,
        desc: 'Dos cifras, sin llevar. Suma decenas y unidades por separado.',
        lesson: {
          title: 'Por partes',
          html: '<p>Un número de dos cifras son <strong>decenas + unidades</strong>. Si ninguna suma pasa de 9, simplemente suma cada parte por su lado.</p><p>El porqué: descomponer convierte un problema mediano en dos problemas triviales.</p>',
          example: '34 + 52 → 30+50 = 80 y 4+2 = 6 → <strong>86</strong>',
          tip: 'Decenas con decenas, unidades con unidades.'
        }
      },
      {
        id: 'suma_acarreo', name: 'Con acarreo', input: 'keypad', target: 9,
        desc: 'Cuando las unidades pasan de 10 y hay que "llevar".',
        lesson: {
          title: 'El acarreo sin miedo',
          html: '<p>Si las unidades suman 10 o más, esa decena extra <strong>se pasa</strong> a las decenas. En papel lo llamabas "llevar una".</p><p>Mentalmente es más fácil así: suma las decenas, suma las unidades, y junta.</p>',
          example: '47 + 25 → 40+20 = 60, 7+5 = 12 → 60+12 = <strong>72</strong>',
          tip: 'Suma decenas, suma unidades, junta: 47+25 = 60+12 = 72.'
        }
      },
      {
        id: 'suma_izquierda', name: 'De izquierda a derecha', input: 'keypad', target: 9,
        desc: 'El método de los calculistas: empieza por lo grande.',
        lesson: {
          title: 'Al revés de la escuela',
          html: '<p>En papel sumas de derecha a izquierda. Mentalmente es mejor <strong>de izquierda a derecha</strong>: primero lo grande, luego lo chico. Así el resultado se va formando y no tienes que memorizar acarreos.</p><p>Es el método de Arthur Benjamin y de todos los calculistas mentales.</p>',
          example: '58 + 36 → 58 + 30 = 88 → 88 + 6 = <strong>94</strong>',
          tip: 'Suma primero las decenas del segundo número, luego sus unidades.'
        }
      },
      {
        id: 'suma_compensar', name: 'Redondear y compensar', input: 'keypad', target: 8,
        desc: 'Los números feos se vuelven bonitos: 47+39 = 47+40−1.',
        lesson: {
          title: 'La técnica estrella',
          html: '<p>Cuando un número termina en 8 o 9, está <strong>casi</strong> en una decena redonda. Súmale la decena completa y <strong>compensa</strong> restando lo que agregaste de más.</p><p>El porqué: sumar 40 es trivial; sumar 39 no. Tu mente prefiere números redondos.</p>',
          example: '47 + 39 → 47 + 40 = 87 → 87 − 1 = <strong>86</strong>',
          tip: 'Si termina en 9: suma la decena y resta 1. Si termina en 8: resta 2.'
        }
      },
      {
        id: 'suma_tres', name: 'Tres números', input: 'keypad', target: 11,
        desc: 'Busca parejas que hagan 10 o números redondos.',
        lesson: {
          title: 'Busca las parejas',
          html: '<p>Con tres números no sumes en orden: <strong>busca la pareja cómoda</strong> primero (la que hace 10, 20 o un número redondo). El orden de la suma no cambia el resultado — úsalo a tu favor.</p>',
          example: '8 + 17 + 12 → (8+12) = 20 → 20 + 17 = <strong>37</strong>',
          tip: 'Reordena: suma primero la pareja que dé un número redondo.'
        }
      }
    ]
  },
  {
    id: 'resta',
    name: 'Resta',
    symbol: '−',
    skills: [
      {
        id: 'resta_digitos', name: 'Básicas', input: 'keypad', target: 4,
        desc: 'Restas pequeñas: el reflejo inverso de la suma.',
        lesson: {
          title: 'La suma al revés',
          html: '<p>Cada resta es una <strong>suma escondida</strong>: 13 − 8 pregunta "¿cuánto le falta a 8 para llegar a 13?". Si dominas las sumas de un dígito, ya sabes estas restas — solo hay que girar la pregunta.</p>',
          example: '13 − 8 → de 8 a 10 van 2, de 10 a 13 van 3 → <strong>5</strong>',
          tip: 'Pregunta al revés: ¿cuánto le falta al chico para llegar al grande?'
        }
      },
      {
        id: 'resta_sin_acarreo', name: 'Sin pedir prestado', input: 'keypad', target: 7,
        desc: 'Dos cifras, sin préstamo: resta cada parte.',
        lesson: {
          title: 'Por partes, otra vez',
          html: '<p>Igual que en la suma: si las unidades de arriba alcanzan, resta <strong>decenas con decenas y unidades con unidades</strong>.</p>',
          example: '76 − 43 → 70−40 = 30 y 6−3 = 3 → <strong>33</strong>',
          tip: 'Decenas con decenas, unidades con unidades.'
        }
      },
      {
        id: 'resta_acarreo', name: 'Pidiendo prestado', input: 'keypad', target: 10,
        desc: 'Cuando las unidades no alcanzan. Aquí caen casi todos.',
        lesson: {
          title: 'El préstamo, en mental',
          html: '<p>Si las unidades no alcanzan (72 − 38: el 2 no alcanza para el 8), no "pidas prestado" como en papel. Mejor <strong>resta de izquierda a derecha</strong>: quita primero las decenas, luego las unidades.</p>',
          example: '72 − 38 → 72 − 30 = 42 → 42 − 8 = <strong>34</strong>',
          tip: 'Quita primero las decenas completas, luego las unidades: 72−38 = 42−8.'
        }
      },
      {
        id: 'resta_compensar', name: 'Redondear y compensar', input: 'keypad', target: 8,
        desc: 'Restar 39 es feo; restar 40 y devolver 1 es fácil.',
        lesson: {
          title: 'Compensar en resta',
          html: '<p>La misma técnica estrella, invertida: si restas un número que termina en 8 o 9, <strong>resta la decena completa y devuelve</strong> la diferencia.</p><p>Ojo con la dirección: si restaste de más, hay que <strong>sumar</strong> de vuelta.</p>',
          example: '82 − 39 → 82 − 40 = 42 → 42 + 1 = <strong>43</strong>',
          tip: 'Resta la decena completa y devuelve: −39 es −40 +1.'
        }
      },
      {
        id: 'resta_complemento', name: 'Complementos a 100', input: 'keypad', target: 7,
        desc: '¿Cuánto falta para 100? Clave para el cambio y los porcentajes.',
        lesson: {
          title: 'La distancia a 100',
          html: '<p>Saber cuánto falta para 100 es oro puro: sirve para dar cambio, para porcentajes y para restar rápido. El truco: las unidades deben sumar <strong>10</strong> y las decenas <strong>9</strong> (porque una decena ya se usó).</p>',
          example: 'De 67 a 100 → unidades: 7→10 son 3; decenas: 6→9 son 3 → <strong>33</strong>',
          tip: 'Unidades que sumen 10, decenas que sumen 9: complemento de 67 es 33.'
        }
      }
    ]
  },
  {
    id: 'mult',
    name: 'Multiplicación',
    symbol: '×',
    skills: [
      {
        id: 'mult_tablas_bajas', name: 'Tablas del 2 al 5', input: 'keypad', target: 4,
        desc: 'Las tablas amables. Deben salir sin pensar.',
        lesson: {
          title: 'Recuerda, no calcules',
          html: '<p>Las tablas del 2 al 5 son las amables: <strong>×2 es duplicar</strong>, <strong>×4 es duplicar dos veces</strong>, <strong>×5 es la mitad de ×10</strong>. La meta es memoria pura: verlas y saberlas.</p>',
          example: '7 × 5 → 7 × 10 = 70 → la mitad → <strong>35</strong>',
          tip: '×2 duplica, ×4 duplica dos veces, ×5 es mitad de ×10.'
        }
      },
      {
        id: 'mult_tablas_altas', name: 'Tablas del 6 al 9', input: 'keypad', target: 5,
        desc: 'Las temidas. Con trucos dejan de serlo.',
        lesson: {
          title: 'Las tablas difíciles',
          html: '<p>Del 6 al 9 hay menos que memorizar de lo que parece: 6×8 es lo mismo que 8×6. Truco del 9: <strong>9×n = 10×n − n</strong>. Y las cifras de la tabla del 9 siempre suman 9 (18, 27, 36...): úsalo para verificar.</p>',
          example: '9 × 7 → 10×7 = 70 → 70 − 7 = <strong>63</strong>',
          tip: 'Para ×9: multiplica por 10 y resta el número. 9×7 = 70−7.'
        }
      },
      {
        id: 'mult_10_100', name: '×10, ×100 y decenas', input: 'keypad', target: 6,
        desc: 'Agregar ceros y combinar: 7 × 30 = 7×3 y un cero.',
        lesson: {
          title: 'El poder de los ceros',
          html: '<p>Multiplicar por 10 o 100 es <strong>recorrer ceros</strong>. Y multiplicar por 30 es multiplicar por 3 <strong>y luego</strong> por 10. Separa siempre el cero: haz la tabla y agrégalo al final.</p>',
          example: '7 × 30 → 7 × 3 = 21 → agrega el cero → <strong>210</strong>',
          tip: 'Ignora el cero, multiplica, y devuélvelo al final.'
        }
      },
      {
        id: 'mult_trucos', name: 'Trucos ×5, ×9, ×11', input: 'keypad', target: 10,
        desc: 'Tres atajos que parecen magia (y son lógica).',
        lesson: {
          title: 'Tres atajos de calculista',
          html: '<p><strong>×5</strong>: multiplica por 10 y saca mitad. <strong>×9</strong>: multiplica por 10 y resta el número. <strong>×11</strong> (con 2 cifras): separa las cifras y pon su suma en medio.</p><p>El porqué: 5, 9 y 11 viven al lado del 10, y el 10 es gratis.</p>',
          example: '23 × 11 → 2 _ 3, en medio 2+3 = 5 → <strong>253</strong>',
          tip: '×5 = ×10 y mitad · ×9 = ×10 menos el número · ×11 = suma en medio.'
        }
      },
      {
        id: 'mult_1x2', name: 'Un dígito × dos cifras', input: 'keypad', target: 12,
        desc: 'El salto grande: 7 × 34 sin papel.',
        lesson: {
          title: 'Distribuir es la clave',
          html: '<p>7 × 34 se parte en dos: <strong>7×30 + 7×4</strong>. De izquierda a derecha: primero lo grande (210), luego lo chico (28), y suma. Esto se llama distribuir, y es la base de toda multiplicación mental.</p>',
          example: '7 × 34 → 7×30 = 210 → 7×4 = 28 → 210+28 = <strong>238</strong>',
          tip: 'Parte el número: 7×34 = 7×30 + 7×4.'
        }
      },
      {
        id: 'mult_duplicar', name: 'Duplicar y mitad', input: 'keypad', target: 8,
        desc: 'Duplicar y sacar mitades: los músculos básicos.',
        lesson: {
          title: 'Duplica y parte',
          html: '<p>Duplicar y sacar mitad son las operaciones mentales más rápidas que existen, y muchas multiplicaciones se reducen a ellas: ×4 = duplicar dos veces, ×5 = ×10 y mitad, ×8 = duplicar tres veces.</p>',
          example: '36 × 4 → 36×2 = 72 → 72×2 = <strong>144</strong>',
          tip: 'Duplica por partes: el doble de 36 es 60+12 = 72.'
        }
      }
    ]
  },
  {
    id: 'div',
    name: 'División',
    symbol: '÷',
    skills: [
      {
        id: 'div_exacta', name: 'Exactas', input: 'keypad', target: 5,
        desc: 'Las tablas al revés: 56 ÷ 8 pregunta 8 × ¿? = 56.',
        lesson: {
          title: 'La tabla al revés',
          html: '<p>Toda división exacta es una <strong>tabla de multiplicar girada</strong>: 56 ÷ 8 pregunta "8 por cuánto da 56". Si tus tablas están firmes, la división es gratis.</p>',
          example: '56 ÷ 8 → 8 × <strong>7</strong> = 56',
          tip: 'Gira la pregunta: ¿8 por cuánto da 56?'
        }
      },
      {
        id: 'div_residuo', name: 'Con residuo', input: 'keypad', target: 10,
        desc: 'Cuando no cabe exacto: cociente y lo que sobra.',
        lesson: {
          title: 'Lo que cabe y lo que sobra',
          html: '<p>23 ÷ 4: busca el <strong>múltiplo de 4 más cercano sin pasarse</strong> (20 = 4×5). El cociente es 5 y sobran 3. Así repartes cuentas, propinas y tiempos en la vida real.</p>',
          example: '23 ÷ 4 → 4×5 = 20 → cociente <strong>5</strong>, residuo <strong>3</strong>',
          tip: 'Busca el múltiplo más cercano sin pasarte; lo que falta es el residuo.'
        }
      },
      {
        id: 'div_5_10', name: 'Entre 5 y 10', input: 'keypad', target: 7,
        desc: 'Dividir entre 10 recorre el punto; entre 5, duplica y ÷10.',
        lesson: {
          title: 'Los divisores amables',
          html: '<p>Dividir entre 10 es quitar un cero. Dividir entre 5 tiene truco elegante: <strong>duplica y divide entre 10</strong> (porque 5 es la mitad de 10).</p>',
          example: '140 ÷ 5 → 140 × 2 = 280 → ÷10 → <strong>28</strong>',
          tip: 'Entre 5: duplica y quita un cero. 140÷5 = 280÷10.'
        }
      },
      {
        id: 'div_estimar', name: 'Estimar cocientes', input: 'choice', target: 9,
        desc: '¿Aproximadamente cuánto es 187 ÷ 6? Elegir bien basta.',
        lesson: {
          title: 'Aproximar es una habilidad',
          html: '<p>En la vida real casi nunca necesitas el decimal exacto: necesitas saber si 187 ÷ 6 anda por 30 y no por 300. Redondea el número a un <strong>múltiplo cómodo del divisor</strong> y divide.</p>',
          example: '187 ÷ 6 → 180 está cerca y 180÷6 = 30 → <strong>≈ 31</strong>',
          tip: 'Redondea al múltiplo cómodo: 187 ≈ 180, y 180÷6 = 30.'
        }
      }
    ]
  },
  {
    id: 'pct',
    name: 'Porcentajes',
    symbol: '%',
    skills: [
      {
        id: 'pct_10_1', name: 'El 10% y el 1%', input: 'keypad', target: 6,
        desc: 'Los dos bloques con los que se construye todo porcentaje.',
        lesson: {
          title: 'Los bloques maestros',
          html: '<p><strong>10% = recorrer el punto un lugar</strong> (10% de 340 es 34). <strong>1% = recorrerlo dos</strong>. Con estos dos bloques puedes armar casi cualquier porcentaje. Esta es la habilidad más útil de toda la app para tu trabajo.</p>',
          example: '10% de 340 = <strong>34</strong> · 1% de 340 = <strong>3.4</strong>',
          tip: '10%: quita un cero (o recorre el punto). 1%: recorre dos.'
        }
      },
      {
        id: 'pct_50_25', name: '50%, 25% y 75%', input: 'keypad', target: 7,
        desc: 'Mitades y cuartos: 25% es la mitad de la mitad.',
        lesson: {
          title: 'Mitades y cuartos',
          html: '<p><strong>50% = mitad</strong>. <strong>25% = mitad de la mitad</strong>. <strong>75% = tres cuartos</strong> (o el total menos un cuarto). Son fracciones disfrazadas: piensa en partir, no en multiplicar.</p>',
          example: '25% de 84 → mitad = 42 → mitad = <strong>21</strong>',
          tip: '25% = mitad de la mitad. 75% = resta el 25% al total.'
        }
      },
      {
        id: 'pct_combinar', name: 'Combinar bloques', input: 'keypad', target: 12,
        desc: '15% = 10% + 5%. Armar cualquier porcentaje con piezas.',
        lesson: {
          title: 'Lego de porcentajes',
          html: '<p>Cualquier porcentaje se arma con bloques: <strong>15% = 10% + la mitad de eso</strong>. 20% = 10% doble. 30% = 10% triple. 5% = mitad del 10%.</p><p>Así calculas propinas al instante.</p>',
          example: '15% de 240 → 10% = 24 → 5% = 12 → <strong>36</strong>',
          tip: 'Arma con bloques: 15% = 10% + 5%; 20% = 10% × 2.'
        }
      },
      {
        id: 'pct_descuento', name: 'Descuentos y propinas', input: 'keypad', target: 14,
        desc: 'Del porcentaje al precio final, como en la vida real.',
        lesson: {
          title: 'El precio final directo',
          html: '<p>Con 25% de descuento no calcules el descuento y luego restes: <strong>pagas el 75%</strong> directamente. Piensa siempre en lo que queda, no en lo que se va.</p>',
          example: '$240 con 25% desc. → pagas 75% → <strong>$180</strong>',
          tip: 'Calcula lo que pagas, no lo que descuentan: 25% desc = pagar 75%.'
        }
      },
      {
        id: 'pct_variacion', name: 'Aumentos y caídas', input: 'keypad', target: 14,
        desc: 'De 200 a 250 ¿qué % subió? El pan de cada día en economía.',
        lesson: {
          title: 'La variación porcentual',
          html: '<p>La pregunta clave de la economía: <strong>el cambio entre el valor inicial</strong>. De 200 a 250 cambió 50, y 50 entre 200 es un cuarto: 25%. Ojo: la base siempre es el valor <strong>inicial</strong>.</p>',
          example: 'De 200 a 250 → cambio 50 → 50/200 = <strong>25%</strong>',
          tip: 'Cambio ÷ valor inicial. La base siempre es el inicio.'
        }
      }
    ]
  },
  {
    id: 'est',
    name: 'Estimación',
    symbol: '≈',
    skills: [
      {
        id: 'est_redondeo', name: 'Redondeo inteligente', input: 'choice', target: 8,
        desc: '38 × 21 anda por 800. Saberlo en 3 segundos.',
        lesson: {
          title: 'Casi es suficiente',
          html: '<p>Para estimar 38 × 21, redondea a <strong>40 × 20 = 800</strong>. Un redondeo hacia arriba y otro hacia abajo se compensan solos. Esta habilidad detecta errores de calculadora y cifras infladas en un reporte.</p>',
          example: '38 × 21 → 40 × 20 = <strong>≈ 800</strong>',
          tip: 'Redondea uno hacia arriba y otro hacia abajo: se compensan.'
        }
      },
      {
        id: 'est_magnitud', name: 'Orden de magnitud', input: 'choice', target: 8,
        desc: '¿Es del orden de cientos, miles o decenas de miles?',
        lesson: {
          title: '¿Cuántos ceros tiene?',
          html: '<p>Antes que el número exacto, pregunta: <strong>¿cuántos ceros tiene la respuesta?</strong> 42 × 310: 40×300 = 12,000 → orden de miles. Equivocarse de orden de magnitud es el error más caro en consultoría y política.</p>',
          example: '42 × 310 → 40 × 300 → <strong>≈ 12,000</strong>',
          tip: 'Multiplica las primeras cifras y cuenta los ceros.'
        }
      },
      {
        id: 'est_razonable', name: '¿Es razonable?', input: 'choice', target: 10,
        desc: 'Sumas rápidas de la vida real: tickets, presupuestos.',
        lesson: {
          title: 'El detector de errores',
          html: '<p>Suma redondeando cada cantidad a la decena cercana y ajusta al final. Con esto revisas un ticket, un presupuesto o una cifra en una reunión <strong>antes de que nadie saque la calculadora</strong>.</p>',
          example: '89 + 45 + 132 → 90 + 45 + 130 = <strong>≈ 265</strong>',
          tip: 'Redondea cada número a la decena más cercana y suma.'
        }
      }
    ]
  }
];

// --- Índices derivados -------------------------------------------------------

export const SKILLS = UNITS.flatMap(u => u.skills.map(s => ({ ...s, unitId: u.id })));
const BY_ID = Object.fromEntries(SKILLS.map(s => [s.id, s]));

export function skillById(id) { return BY_ID[id]; }
export function unitById(id) { return UNITS.find(u => u.id === id); }

// --- Progresión ---------------------------------------------------------------
// Estados: locked → available → proficient (dominada) → mastered (coronada)

export function skillStatus(id, state) {
  const st = state.skills[id];
  if (st && st.mastered) return 'mastered';
  if (st && st.proficient) return 'proficient';
  return isUnlocked(id, state) ? 'available' : 'locked';
}

export function isUnlocked(id, state) {
  for (let ui = 0; ui < UNITS.length; ui++) {
    const unit = UNITS[ui];
    const si = unit.skills.findIndex(s => s.id === id);
    if (si === -1) continue;
    // Primera habilidad de la unidad: requiere unidad desbloqueada
    if (si === 0) return isUnitUnlocked(ui, state);
    // Las demás: la anterior debe estar dominada
    const prev = unit.skills[si - 1].id;
    const pst = state.skills[prev];
    return !!(pst && pst.proficient);
  }
  return false;
}

export function isUnitUnlocked(unitIndex, state) {
  if (unitIndex === 0) return true;
  const prev = UNITS[unitIndex - 1];
  return prev.skills.every(s => {
    const st = state.skills[s.id];
    return st && st.proficient;
  });
}

export function unlockedSkills(state) {
  return SKILLS.filter(s => isUnlocked(s.id, state));
}

// La "frontera": primera habilidad desbloqueada aún no dominada
export function frontierSkill(state) {
  return SKILLS.find(s => {
    if (!isUnlocked(s.id, state)) return false;
    const st = state.skills[s.id];
    return !(st && st.proficient);
  }) || null;
}

export function proficientSkills(state) {
  return SKILLS.filter(s => {
    const st = state.skills[s.id];
    return st && st.proficient;
  });
}
