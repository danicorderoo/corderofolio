# Portafolio — Daniel Cordero

Portafolio personal de **Daniel Cordero**, *Senior Full-Stack Developer*. Versión rediseñada: moderna, profesional y visualmente atractiva, orientada a demostrar las competencias de roles full-stack senior (React/Next.js + Node/NestJS + AWS, Clean Architecture, DDD, event-driven).

## ✨ Características

- **Posicionamiento senior** — stack organizado por categorías (Frontend, Backend & APIs, AWS & Cloud, Bases de datos, DevOps & IaC, Arquitectura) que mapea con los requisitos de las vacantes objetivo.
- **Sección de Arquitectura** — principios de ingeniería (Clean Architecture & DDD, event-driven & microservicios, cloud-native en AWS, observabilidad & CI/CD).
- **Diseño Memphis 80s/90s** — maximalismo sobre fondo oscuro cálido: bordes gruesos, sombras duras, confetti geométrico, stickers rotados, marquees y grano de película.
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
```

## 📁 Estructura

```
app/
  layout.tsx        # layout raíz, fuentes, metadata, provider de idioma
  page.tsx          # composición de secciones
  globals.css       # estilos base + utilidades
components/
  Navbar.tsx        # navegación fija con toggle de idioma
  Hero.tsx          # sección de inicio
  Skills.tsx        # stack por categorías
  Services.tsx      # servicios + principios de ingeniería
  Projects.tsx      # proyectos destacados con highlights técnicos
  Contact.tsx       # canales de contacto
  Footer.tsx        # pie de página
  Reveal.tsx        # helper de animación al hacer scroll
  memphis/          # decoración: Shapes, Confetti, Marquee, MarqueeCta
lib/
  content.ts        # contenido bilingüe (datos + textos)
  language-context.tsx  # estado de idioma
```

## 🌐 Contenido

Para editar textos, proyectos, skills o contactos, modifica un único archivo:
**`lib/content.ts`**. Todo el contenido está centralizado y tipado en ES/EN.

## ☁️ Deploy

Listo para [Vercel](https://vercel.com/): conecta el repositorio e importa. No requiere configuración adicional.
