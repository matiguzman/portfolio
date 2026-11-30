# Portfolio — Matías Guzmán

Sitio personal hecho con [Astro](https://astro.build). Una página, oscura y tipográfica, con animaciones en CSS.

## Correrlo en tu computador

```bash
npm install
npm run dev
```

Queda en http://localhost:4321

## Dónde editar

| Qué | Archivo |
|---|---|
| Textos, proyectos, links, capabilities, tools | `src/data/site.ts` |
| Frase principal y párrafo grande | `src/components/Hero.astro`, `src/components/Statement.astro` |
| Colores, tipografías, animaciones | `src/styles/global.css` |

Antes de publicar:

1. Reemplaza todo lo que está entre `[CORCHETES]` en `src/data/site.ts`.
2. Deja tu CV como `public/cv.pdf`.
3. Agrega `public/og.png` de 1200×630 (la preview al compartir el link).
4. Cambia `site` en `astro.config.mjs` por tu dominio.

## Publicar en Vercel

1. Sube este repo a GitHub (`matiguzman/portfolio`, por ejemplo).
2. En vercel.com → **Add New → Project** → importa el repo. Detecta Astro solo.
4. En **Settings → Domains** conecta tu dominio.

Cada `git push` a `main` vuelve a publicar el sitio.
