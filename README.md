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

## Idiomas (inglés y español)

El sitio está en dos idiomas: inglés en `/` y español en `/es/`. El selector **EN | ES** del menú lleva a la misma página en el otro idioma.

| Qué | Dónde |
|---|---|
| Textos de la portada y proyectos (ambos idiomas) | `src/data/site.ts` (`content.en` y `content.es`) |
| Frase principal, párrafo grande y cierre | `src/components/Hero.astro`, `Statement.astro`, `Contact.astro` |
| Textos de cada caso (ambos idiomas) | `src/views/*.astro`, en el objeto `T` al inicio de cada archivo |
| Rutas | `src/pages/` (inglés) y `src/pages/es/` (español): solo cargan la vista |

Cuando cambies un texto, cámbialo en los dos idiomas.

## Publicar en Vercel

1. Sube este repo a GitHub (`matiguzman/portfolio`, por ejemplo).
2. En vercel.com → **Add New → Project** → importa el repo. Detecta Astro solo.
4. En **Settings → Domains** conecta tu dominio.

Cada `git push` a `main` vuelve a publicar el sitio.
