# Numen

Entrenamiento diario de cálculo mental. PWA minimalista instalable en iPhone.

- **Pedagogía**: repetición espaciada (SM-2), práctica de recuperación, intercalado y
  aprendizaje por maestría, con técnicas de cálculo mental de Arthur Benjamin.
- **Modos**: sesión guiada (5/10/15 min), sprint, precisión y reto del día.
- **Sin castigos**: racha con protector, XP, niveles e insignias.
- **Stack**: HTML/CSS/JS vanilla, sin dependencias. Funciona offline (service worker).

## Desarrollo local

```
python -m http.server 8341
```

## Publicación

Cada `git push` a `main` actualiza GitHub Pages. **Importante**: subir la versión de
`CACHE` en `sw.js` en cada cambio para que los teléfonos reciban la actualización.
