# Portafolio — Daniel Cordero

Portafolio personal de **Daniel Cordero**, *Full-Stack Developer* en Buenos Aires: productos web y móviles con React/Next.js/React Native + Node/NestJS, MVPs para startups y desarrollo asistido por IA.

## ✨ Características

- **Stack por categorías** — Frontend, Backend & APIs, IA & Agentes, Pagos & integraciones, Bases de datos, Herramientas & rendimiento.
- **Cómo construyo** — código mantenible, desarrollo asistido por IA, rendimiento & SEO, entregas ágiles.
- **Diseño Memphis 80s/90s** — maximalismo cálido: secciones de colores alternados con cortes geométricos, bordes gruesos, sombras duras, confetti, stickers rotados y grano de película.
- **Blog** — sección en la portada y un artículo con dirección propia (`/blog/brokk-software-factory`).
- **Bilingüe (ES / EN)** — toggle de idioma con persistencia en `localStorage` y autodetección por navegador.
- **Animaciones suaves** — entradas al hacer scroll y micro-interacciones con Framer Motion.
- **100% responsivo** — móvil, tablet y desktop, con menú hamburguesa en móvil.
- **Optimizado** — generación estática, SEO con metadata + Open Graph, fuentes de Google optimizadas.

## 🛠 Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## 🚀 Desarrollo

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:3000)
npm run build    # build de producción
npm run start    # servir el build
npm run lint     # ESLint
npm run typecheck  # tipos, sin compilar
npm test         # tests con Playwright (requiere npm run build antes)
```

## 📁 Estructura

```
app/
  layout.tsx        # layout raíz, fuentes, metadata, provider de idioma
  page.tsx          # composición de secciones de la portada
  blog/brokk-software-factory/page.tsx  # artículo y sus metadatos
  globals.css       # estilos base + utilidades
components/
  Navbar.tsx        # navegación fija con toggle de idioma
  Hero.tsx          # sección de inicio
  Skills.tsx        # stack por categorías
  Services.tsx      # servicios + principios de ingeniería
  Projects.tsx      # proyectos destacados con highlights técnicos
  Blog.tsx          # tarjeta del artículo en la portada
  Article.tsx       # cuerpo del artículo
  Contact.tsx       # canales de contacto
  Footer.tsx        # pie de página
  Reveal.tsx        # helper de animación al hacer scroll
  memphis/          # decoración: Shapes, Confetti, SectionCut
lib/
  content.ts        # contenido bilingüe (datos + textos)
  language-context.tsx  # estado de idioma
```

## 🌐 Contenido

Para editar textos, proyectos, skills o contactos, modifica un único archivo:
**`lib/content.ts`**. Todo el contenido está centralizado y tipado en ES/EN.

## ☁️ Deploy

Listo para [Vercel](https://vercel.com/): conecta el repositorio e importa. No requiere configuración adicional.

Cada merge a `master` se publica solo y después se prueba el sitio en producción (`pruebas-produccion/`).
