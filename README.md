# davidca.es

Portfolio personal de David Carmona Arrabal.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (paleta inspirada en Crea-me 3D)
- [next-intl](https://next-intl.dev/) para español (`/es`) e inglés (`/en`)
- [next-themes](https://github.com/pacocoursey/next-themes) para modo claro/oscuro
- [framer-motion](https://motion.dev/) para animaciones
- [SendGrid](https://sendgrid.com/) para el formulario de contacto

## Desarrollo

```bash
npm install
npm run dev
```

Variables de entorno (`.env.local`):

```
SENDGRID_API_KEY=...
```

## Estructura

- `messages/` — textos en cada idioma
- `src/data/` — proyectos, tecnologías y datos de contacto
- `src/components/sections/` — secciones de la página
- `src/components/brand/` — logotipo, rejilla isométrica y ejes 3D
- `src/app/api/contact/` — endpoint del formulario de contacto
