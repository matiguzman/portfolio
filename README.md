# Portfolio — Matías Guzmán

Sitio personal hecho con [Astro](https://astro.build). Una página, oscura y tipográfica, con animaciones en CSS y un heatmap de commits de GitHub (últimos 6 meses).

## Correrlo en tu computador

```bash
npm install
cp .env.example .env   # y pega tu GITHUB_TOKEN (opcional, para ver el heatmap)
npm run dev
```

Queda en http://localhost:4321

## Dónde editar

| Qué | Archivo |
|---|---|
| Textos, proyectos, links, capabilities, tools | `src/data/site.ts` |
| Frase principal y párrafo grande | `src/components/Hero.astro`, `src/components/Statement.astro` |
| Colores, tipografías, animaciones | `src/styles/global.css` |
| Heatmap de GitHub | `src/components/Activity.astro` (`WEEKS_SHOWN` = semanas visibles) |

Antes de publicar:

1. Reemplaza todo lo que está entre `[CORCHETES]` en `src/data/site.ts`.
2. Deja tu CV como `public/cv.pdf`.
3. Agrega `public/og.png` de 1200×630 (la preview al compartir el link).
4. Cambia `site` en `astro.config.mjs` por tu dominio.

## Heatmap de GitHub

La sección "I ship most days" aparece sola cuando hay datos de GitHub. Sin token, se oculta: el sitio nunca muestra datos inventados.

Se trae de la API de GitHub cada vez que se construye el sitio.

1. Crea un token en https://github.com/settings/personal-access-tokens (fine-grained, sin permisos extra; con acceso de solo lectura a repos públicos basta).
2. En Vercel: **Settings → Environment Variables** → `GITHUB_TOKEN` = tu token.
3. Si quieres que cuenten tus commits en repos privados: en GitHub, perfil → *Contribution settings* → activa **Include private contributions on my profile**. Solo se ven los conteos, nunca los nombres de los repos.

**Que se actualice solo todos los días:**

1. En Vercel: **Settings → Git → Deploy Hooks** → crea uno para la rama `main` y copia la URL.
2. En GitHub, en el repo: **Settings → Secrets and variables → Actions** → nuevo secreto `VERCEL_DEPLOY_HOOK` con esa URL.
3. El workflow `.github/workflows/daily-rebuild.yml` vuelve a publicar el sitio cada mañana.

## Publicar en Vercel

1. Sube este repo a GitHub (`matiguzman/portfolio`, por ejemplo).
2. En vercel.com → **Add New → Project** → importa el repo. Detecta Astro solo.
3. Agrega `GITHUB_TOKEN` en Environment Variables antes del primer deploy.
4. En **Settings → Domains** conecta tu dominio.

Cada `git push` a `main` vuelve a publicar el sitio.
