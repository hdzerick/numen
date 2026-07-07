# CLAUDE.md — Cerebro del Proyecto Numen

> Fuente de verdad entre sesiones. Léelo completo al iniciar cada sesión en este proyecto.

## Qué es Numen
App de entrenamiento matemático (PWA instalable en el iPhone 16 de Erick) para recuperar
fluidez en aritmética mental. Estilo Duolingo pero con pedagogía real: repetición espaciada
(SM-2), práctica de recuperación, intercalado y aprendizaje por maestría. En v2 crecerá hacia
matemáticas aplicadas a economía y política.

## Quién es Erick
- 28 años, economista. Consultor empresarial y coordinador de protocolo de un senador.
- Perdió fluidez aritmética por depender de la calculadora. Quiere recuperar el cálculo mental.
- Idioma: **español siempre**. Nivel técnico básico-intermedio. Windows 11 + PowerShell.
- Solo recursos **gratis**. Aprende jugando y con el porqué de cada técnica.

## Decisiones de diseño (aprobadas)
- **PWA** vanilla HTML/CSS/JS, sin frameworks ni build. Deploy en **GitHub Pages**.
- Estética: **claro minimalista** (fondo #FAFAF7, acento azul tinta #2B4C7E, tipografía sistema).
- v1 = solo aritmética (6 unidades). v2 = economía/política (interés compuesto, elasticidades,
  proporcionalidad electoral, encuestas). **No construir v2 sin base sólida.**
- Progreso local en `localStorage` (clave `numen_v1`) + exportar/importar respaldo JSON.
- Sin castigos (sin vidas/corazones). Racha + protector, XP/niveles, insignias, desbloqueo por maestría.
- Respuesta mixta: teclado numérico propio (exactas) + opción múltiple (estimación).

## Arquitectura
- `index.html` — SPA única, viewport-fit=cover para iPhone 16.
- `css/app.css` — sistema de diseño completo (variables CSS al inicio).
- `js/curriculum.js` — **datos** del currículo: unidades → habilidades → lecciones. Aquí se
  agregan temas nuevos (v2 se agrega aquí + generadores).
- `js/generator.js` — generadores paramétricos de ejercicios, uno por habilidad (`GENERATORS`).
  Todos aceptan un `rng` para el reto diario determinista.
- `js/engine.js` — sesiones: guiada (por tiempo, interleaving 40/40/20), práctica (10),
  sprint (60/90/120s), precisión (10), reto diario. Registra intentos, calcula maestría.
- `js/srs.js` — SM-2 simplificado. La calidad se deriva sola de precisión+velocidad.
- `js/gamification.js` — racha (con protector ganado cada 7 días, máx 2), XP, niveles, insignias.
- `js/storage.js` — estado único versionado en localStorage.
- `js/ui/*.js` — vistas: home, map (camino), lesson, game, results, profile.
- `sw.js` + `manifest.json` — PWA offline (cache-first). **Al cambiar archivos, subir la
  versión `CACHE` en sw.js** para que el iPhone reciba la actualización.

## Reglas de progresión (importantes al tocar el motor)
- Habilidad **disponible** → practicar → **dominada** (proficient: ≥8/10 últimos intentos) →
  desbloquea la siguiente → **coronada** (mastered: ≥9/10 + mediana de tiempo ≤ objetivo) →
  entra al SRS para repaso espaciado.
- Una unidad se desbloquea cuando todas las habilidades de la anterior están dominadas.
- La sesión guiada mezcla: ~40% repasos SRS vencidos, ~40% habilidad frontera, ~20% dominadas.

## Publicación
- Repo GitHub + GitHub Pages. Deploy = commit + push a `main`.
- Recordar: subir versión de `CACHE` en `sw.js` en cada cambio visible.

## Sistema de movimiento (craft visual)
- Tokens en `:root`: curvas `--ease-out/-in/-spring/-standard` y duraciones `--dur*`.
- Filosofía Emil Kowalski: el movimiento comunica jerarquía y continuidad, nunca decora.
  - Transición de vista direccional en `go()` (`.view-enter` + `data-nav`, jerarquía `DEPTH`).
  - Entradas escalonadas: envolver contenido en `.stagger`; nodos del mapa animan solos.
  - Press feedback con resorte (scale .92–.965), sombras de elevación al presionar.
  - Acierto: check SVG dibujado (`fb-check`); error: shake. Reto/resultados: count-up desde 0.
  - Háptico sutil vía `haptic()` (iOS Safari lo ignora, nunca molesta).
- **Siempre** respetar `prefers-reduced-motion` (ya hay un bloque global que lo anula).
- Escala de elevación: `--shadow-xs/-/-md/-lg/-accent`. No inventar sombras sueltas.

## Nota de desarrollo local
- Usar `python devserver.py <puerto>` (envía `no-store`) para que el navegador no cachee
  módulos ES durante la construcción. En producción el cacheo lo maneja `sw.js`.
- El preview corre desde `Proyecto Kasparov/.claude/launch.json` (config "numen").

## Estado actual
- **Versión:** v1 (2026-07-06). App funcional + **rediseño de craft visual aplicado**
  (animación tipo resorte, micro-interacciones, transiciones, profundidad, tipografía).
- **Verificado** en preview 375–393px: home, juego, resultados, mapa, sin errores de consola.
- **Pendiente:** publicar en GitHub Pages (Erick creando cuenta personal) para instalar en iPhone.
