# David Trejo

Pagina personal minimalista hecha con Next.js, Tailwind CSS y Markdown.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Blog

Las notas viven en `content/` como archivos `.md`.

```md
---
title: "El futuro de las baterias"
date: "2026-06-09"
description: "Bajada opcional para el timeline."
---

Contenido aqui.
```

El timeline de `/blog` se ordena por `date` descendente.

## GitHub Pages

El sitio esta configurado con `output: "export"` en `next.config.ts`.

```bash
npm run build
```

Next genera la version estatica en `out/`.
