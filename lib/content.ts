export type Lang = "es" | "en";

// Vista previa al compartir. Imagen fija: si cambia el rol, hay que regenerar public/og.png.
// La dirección apunta a producción, como la canónica.
export const ogImage = {
  url: "https://corderofolio.vercel.app/og.png",
  width: 1200,
  height: 630,
  alt: "Daniel Cordero — Semi Senior Full-Stack Developer",
};

export type SkillGroup = {
  icon: string;
  color: string;
  title: { es: string; en: string };
  items: string[];
};

export type Service = {
  icon: string;
  color: string;
  title: { es: string; en: string };
  desc: { es: string; en: string };
  stack: string[];
};

export type Principle = {
  icon: string;
  color: string;
  title: { es: string; en: string };
  desc: { es: string; en: string };
  tags: string[];
};

export type Project = {
  title: string;
  tagline: { es: string; en: string };
  desc: { es: string; en: string };
  highlights: { es: string; en: string }[];
  stack: string[];
  url: string;
  accent: string;
  image: string;
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "layout",
    color: "#FF4FA3",
    title: { es: "Frontend", en: "Frontend" },
    items: [
      "TypeScript",
      "React 18",
      "Next.js (SSR · SSG · ISR)",
      "React Native",
      "Zustand / Redux Toolkit",
      "Tailwind CSS",
    ],
  },
  {
    icon: "server",
    color: "#3DDAD7",
    title: { es: "Backend & APIs", en: "Backend & APIs" },
    items: ["Node.js", "Express", "NestJS", "REST APIs", "Auth JWT", "Swagger UI"],
  },
  {
    icon: "sparkles",
    color: "#9B5DE5",
    title: { es: "IA & Agentes", en: "AI & Agents" },
    items: [
      "Claude (Anthropic)",
      "MCP (Model Context Protocol)",
      "AI Skills / Tools",
      "LLM APIs",
      "Prompt Engineering",
    ],
  },
  {
    icon: "boxes",
    color: "#FF8552",
    title: { es: "Pagos & integraciones", en: "Payments & integrations" },
    items: ["Stripe", "MercadoPago", "Webhooks", "Resend", "Supabase"],
  },
  {
    icon: "database",
    color: "#FFD23F",
    title: { es: "Bases de datos", en: "Databases" },
    items: ["PostgreSQL", "MongoDB", "Redis", "Supabase (Postgres)"],
  },
  {
    icon: "settings",
    color: "#FF4FA3",
    title: { es: "Herramientas & rendimiento", en: "Tooling & performance" },
    items: ["Git & GitHub", "Docker", "Vercel", "SEO", "Core Web Vitals", "Scrum"],
  },
];

export const services: Service[] = [
  {
    icon: "layout",
    color: "#FF4FA3",
    title: { es: "Frontend de alto rendimiento", en: "High-performance frontend" },
    desc: {
      es: "Interfaces en React 18 y Next.js con SSR, SSG e ISR para sitios de alto tráfico: rápidas, accesibles y optimizadas para SEO y Core Web Vitals.",
      en: "React 18 and Next.js interfaces with SSR, SSG and ISR for high-traffic sites: fast, accessible and optimized for SEO and Core Web Vitals.",
    },
    stack: ["React 18", "Next.js", "TypeScript", "Zustand"],
  },
  {
    icon: "server",
    color: "#3DDAD7",
    title: { es: "Backend & APIs", en: "Backend & APIs" },
    desc: {
      es: "APIs REST con NestJS y Node.js, autenticación JWT, integración de pagos (Stripe, MercadoPago) y caché con Redis sobre PostgreSQL o MongoDB.",
      en: "REST APIs with NestJS and Node.js, JWT auth, payment integrations (Stripe, MercadoPago) and Redis caching on top of PostgreSQL or MongoDB.",
    },
    stack: ["NestJS", "Node.js", "REST", "PostgreSQL"],
  },
  {
    icon: "rocket",
    color: "#FF8552",
    title: { es: "MVPs para startups", en: "MVPs for startups" },
    desc: {
      es: "De la idea a producción: MVP web o móvil con Next.js o React Native y backend en Node, con auth, pagos e IA integrada, entregado en sprints cortos.",
      en: "From idea to production: a web or mobile MVP with Next.js or React Native and a Node backend, with auth, payments and built-in AI, shipped in short sprints.",
    },
    stack: ["Next.js", "React Native", "Node.js", "IA"],
  },
];

export const principles: Principle[] = [
  {
    icon: "boxes",
    color: "#FF4FA3",
    title: { es: "Código mantenible", en: "Maintainable code" },
    desc: {
      es: "TypeScript de punta a punta, componentes reutilizables y capas claras entre UI, lógica y datos, para que el producto sea fácil de evolucionar.",
      en: "End-to-end TypeScript, reusable components and clear layers between UI, logic and data, so the product is easy to evolve.",
    },
    tags: ["TypeScript", "SOLID", "Componentes"],
  },
  {
    icon: "sparkles",
    color: "#9B5DE5",
    title: { es: "Desarrollo asistido por IA", en: "AI-assisted development" },
    desc: {
      es: "Uso Claude Code a diario para analizar, refactorizar, generar tests y documentar. Reviso cada cambio antes de integrarlo: la herramienta acelera, la responsabilidad es mía.",
      en: "I use Claude Code daily to analyze, refactor, generate tests and document. I review every change before merging: the tool speeds things up, the responsibility stays mine.",
    },
    tags: ["Claude Code", "CLAUDE.md", "Code review"],
  },
  {
    icon: "activity",
    color: "#FFD23F",
    title: { es: "Rendimiento & SEO", en: "Performance & SEO" },
    desc: {
      es: "SSR, SSG e ISR con Next.js, optimización de carga y SEO técnico para que el producto sea rápido y encontrable desde el primer día.",
      en: "SSR, SSG and ISR with Next.js, load optimization and technical SEO so the product is fast and discoverable from day one.",
    },
    tags: ["Core Web Vitals", "SEO técnico", "Next.js"],
  },
  {
    icon: "workflow",
    color: "#3DDAD7",
    title: { es: "Entregas ágiles", en: "Agile delivery" },
    desc: {
      es: "Trabajo en sprints con Scrum: entregas frecuentes, comunicación clara y prioridades alineadas con el negocio.",
      en: "I work in Scrum sprints: frequent releases, clear communication and priorities aligned with the business.",
    },
    tags: ["Scrum", "Sprints", "Remoto"],
  },
];

export const projects: Project[] = [
  {
    title: "Clubi",
    tagline: { es: "SaaS propio · gimnasios y clubes", en: "My own SaaS · gyms & clubs" },
    desc: {
      es: "Producto propio: plataforma argentina para gimnasios, estudios, academias y clubes con página web, planes de membresía, reservas con cupo y cobros por Mercado Pago o transferencia, todo en un link que los socios abren desde Instagram o WhatsApp.",
      en: "My own product: an Argentine platform for gyms, studios, academies and clubs with a website, membership plans, capacity-limited class booking and payments via Mercado Pago or bank transfer, all in one link members open from Instagram or WhatsApp.",
    },
    highlights: [
      {
        es: "Lo diseñé, construí y opero de punta a punta en Next.js: landing, panel del dueño y portal del socio",
        en: "Designed, built and run it end to end in Next.js: landing page, owner dashboard and member portal",
      },
      {
        es: "Multi-sede con roles de staff, reservas por horario con cupo según plan y vocabulario que se adapta a cada rubro",
        en: "Multi-location with staff roles, time-slot booking with plan-based capacity and wording that adapts to each business type",
      },
      {
        es: "Cobros con Mercado Pago, débito automático o transferencia con comprobante que aprueba el dueño, más recordatorios automáticos de vencimiento",
        en: "Payments via Mercado Pago, automatic debit or bank transfer with a receipt the owner approves, plus automatic due-date reminders",
      },
      {
        es: "Portal del socio con acceso por código enviado por email y modelo freemium con planes Gratis, Pro y Equipo",
        en: "Member portal with email one-time-code access and a freemium model with Free, Pro and Team plans",
      },
    ],
    stack: ["Next.js", "Mercado Pago", "Multi-sede", "Roles & permisos"],
    url: "https://clubi.org",
    accent: "#FF8552",
    image: "/projects/clubi.png",
  },
  {
    title: "Real Seguros",
    tagline: { es: "Portal de clientes y cotizador", en: "Customer portal & quoting" },
    desc: {
      es: "Portal de clientes para una aseguradora en Venezuela y backend del cotizador de pólizas en tiempo real.",
      en: "Customer portal for an insurer in Venezuela and the backend of its real-time policy quoting tool.",
    },
    highlights: [
      { es: "Portal en Next.js con login JWT, consulta de pólizas, pagos en línea, tickets de soporte y dashboard", en: "Next.js portal with JWT login, policy lookup, online payments, support tickets and a dashboard" },
      { es: "Backend del cotizador: API REST con caché Redis para comparar pólizas en tiempo real", en: "Quoting backend: REST API with Redis caching to compare policies in real time" },
      { es: "Más autogestión para los clientes y menos carga operativa para la aseguradora", en: "More customer self-service and less operational load for the insurer" },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Redis"],
    url: "https://real-seguros.com",
    accent: "#3DDAD7",
    image: "/projects/Real-seguros.png",
  },
  {
    title: "VivePlus",
    tagline: { es: "SaaS de fidelización y CRM", en: "Loyalty & CRM SaaS" },
    desc: {
      es: "Plataforma mexicana de fidelización de clientes: programas de lealtad, cashback, redes de descuento y CRM para marcas y comercios.",
      en: "Mexican customer-loyalty platform: loyalty programs, cashback, discount networks and CRM for brands and merchants.",
    },
    highlights: [
      {
        es: "Lideré el frontend en React: programas de lealtad, cashback, promociones, segmentación de clientes y campañas",
        en: "Led the React frontend: loyalty programs, cashback, promotions, customer segmentation and campaigns",
      },
      {
        es: "Dashboards de KPIs (retención y conversión) con Chart.js",
        en: "KPI dashboards (retention and conversion) with Chart.js",
      },
      {
        es: "Resultado: 30 % menos tiempo de gestión de campañas",
        en: "Result: 30% less time spent managing campaigns",
      },
    ],
    stack: ["React", "Redux Toolkit", "Zustand", "Tailwind CSS", "Chart.js"],
    url: "https://viveplus.vercel.app",
    accent: "#FFD23F",
    image: "/projects/VivePlus.png",
  },
  {
    title: "BLCK",
    tagline: { es: "E-commerce · proyecto propio", en: "E-commerce · side project" },
    desc: {
      es: "Tienda online completa en Next.js con catálogo por categorías, carrito persistente y checkout con MercadoPago, sobre Supabase (Postgres, Auth y Storage) y panel admin de productos, órdenes y stock.",
      en: "Full online store in Next.js with a category catalog, persistent cart and MercadoPago checkout, on top of Supabase (Postgres, Auth and Storage) with an admin panel for products, orders and stock.",
    },
    highlights: [
      {
        es: "Checkout con reserva de stock, webhook de MercadoPago y cron job que cancela órdenes vencidas y libera inventario",
        en: "Checkout with stock reservation, MercadoPago webhook and a cron job that cancels expired orders and releases inventory",
      },
      {
        es: "Panel admin de productos, órdenes y envíos, emails transaccionales con Resend y modo demo con datos mock sin backend",
        en: "Admin panel for products, orders and shipping, transactional emails with Resend and a mock-data demo mode with no backend",
      },
    ],
    stack: ["Next.js", "Supabase", "MercadoPago", "Tailwind"],
    url: "https://ecommerce-blck.vercel.app",
    accent: "#FF4FA3",
    image: "/projects/ecommerce-blck.png",
  },
  {
    title: "Rentiva",
    tagline: { es: "Demo técnica · garantía de rentas", en: "Tech demo · rent guarantee" },
    desc: {
      es: "Demo de portfolio: la UI completa de una plataforma de garantía de alquileres que funciona 100% sin backend — GraphQL simulado, auth por roles y datos que persisten en el navegador. Marca y datos ficticios.",
      en: "Portfolio demo: the full UI of a rent guarantee platform running 100% without a backend — mocked GraphQL, role-based auth and data persisted in the browser. Fictional brand and data.",
    },
    highlights: [
      {
        es: "Mock link de Apollo que resuelve cada operación GraphQL contra una demo DB en localStorage: las mutations escriben de verdad",
        en: "Apollo mock link that resolves every GraphQL operation against a localStorage demo DB: mutations actually write",
      },
      {
        es: "Auth simulada con 6 roles seleccionables y JWT falso pero bien formado, replicando la API de Firebase sin red",
        en: "Simulated auth with 6 selectable roles and a fake but well-formed JWT, replicating the Firebase API with no network",
      },
    ],
    stack: ["Remix", "TypeScript", "Apollo GraphQL", "Zustand"],
    url: "https://rentiva-gilt.vercel.app",
    accent: "#9B5DE5",
    image: "/projects/rentiva.png",
  },
];

export const contacts = [
  {
    icon: "message-circle",
    color: "#3DDAD7",
    label: "WhatsApp",
    value: "+54 911 3844 0476",
    note: { es: "Consultas rápidas · respuesta < 24h", en: "Quick queries · reply < 24h" },
    href: "https://wa.me/5491138440476",
  },
  {
    icon: "mail",
    color: "#FF4FA3",
    label: "Email",
    value: "soydcordero@gmail.com",
    note: { es: "Comunicación formal y archivos", en: "Formal communication & files" },
    href: "mailto:soydcordero@gmail.com",
  },
  {
    icon: "linkedin",
    color: "#9B5DE5",
    label: "LinkedIn",
    value: "/in/dcordero-ing",
    note: { es: "Networking profesional", en: "Professional networking" },
    href: "https://linkedin.com/in/dcordero-ing",
  },
];

export const article = {
  path: "/blog/brokk-software-factory",
  title: {
    es: "Brokk: mi forma de trabajar con una software factory",
    en: "Brokk: how I work with a software factory",
  },
  summary: {
    es: "Por qué dejé de avanzar prompt tras prompt y pasé a trabajar con tickets, trazabilidad y validación.",
    en: "Why I stopped moving forward prompt by prompt and started working with tickets, traceability and validation.",
  },
  sections: [
    {
      id: "problema",
      title: { es: "El problema: prompt tras prompt", en: "The problem: prompt after prompt" },
      body: {
        es: "Trabajar con IA encadenando un prompt detrás de otro me obligaba a repetir contexto y a seguir cada paso de cerca. Con el tiempo me costaba saber qué había pedido, qué había cambiado y por qué.",
        en: "Working with AI by chaining one prompt after another forced me to repeat context and watch every step closely. Over time it became hard to tell what I had asked for, what had changed and why.",
      },
    },
    {
      id: "software-factory",
      title: { es: "Por qué una software factory", en: "Why a software factory" },
      body: {
        es: "Una software factory convierte esa conversación suelta en un proceso: cada trabajo se describe, se aprueba, se construye y se revisa siguiendo los mismos pasos.",
        en: "A software factory turns that loose conversation into a process: every piece of work is described, approved, built and reviewed through the same steps.",
      },
    },
    {
      id: "brokk",
      title: { es: "Qué es Brokk", en: "What Brokk is" },
      body: {
        es: "Brokk es la software factory con la que trabajo. Parto de un pedido, lo convierto en un ticket y los agentes avanzan sobre él mientras yo decido qué se aprueba.",
        en: "Brokk is the software factory I work with. I start from a request, turn it into a ticket, and agents move it forward while I decide what gets approved.",
      },
    },
    {
      id: "tickets-gastos",
      title: { es: "Tickets y gastos", en: "Tickets and costs" },
      body: {
        es: "Cada tarea vive en un ticket, con su alcance y sus criterios de aceptación. Así también puedo mirar el gasto asociado a cada trabajo y no solo el total.",
        en: "Each task lives in a ticket, with its scope and acceptance criteria. That also lets me look at the cost of each piece of work, not just the total.",
      },
    },
    {
      id: "modelos",
      title: { es: "Distintos modelos", en: "Different models" },
      body: {
        es: "No todas las tareas piden lo mismo, así que puedo usar distintos modelos según el trabajo que haya que hacer.",
        en: "Not every task needs the same thing, so I can use different models depending on the work to be done.",
      },
    },
    {
      id: "trazabilidad",
      title: { es: "Trazabilidad y bitácora", en: "Traceability and logbook" },
      body: {
        es: "Lo que se decide y lo que se hace queda registrado en una bitácora. Puedo volver sobre un ticket y entender cómo se llegó al resultado.",
        en: "What gets decided and what gets done is recorded in a logbook. I can go back to a ticket and understand how the result came about.",
      },
    },
    {
      id: "validacion",
      title: { es: "Validación con otro modelo", en: "Validation with another model" },
      body: {
        es: "El trabajo de un modelo lo valida otro. Esa segunda mirada ayuda a detectar lo que el primero pasó por alto, y la decisión final sigue siendo mía.",
        en: "One model's work is validated by another. That second look helps catch what the first one missed, and the final call is still mine.",
      },
    },
    {
      id: "experiencia",
      title: { es: "Mi experiencia", en: "My experience" },
      body: {
        es: "Trabajar así me pide pensar mejor el pedido antes de empezar. A cambio, tengo el proceso más ordenado y sé dónde mirar cuando algo no sale como esperaba.",
        en: "Working this way asks me to think the request through before starting. In return, the process is more orderly and I know where to look when something doesn't turn out as expected.",
      },
    },
    {
      id: "cierre",
      title: { es: "Cierre", en: "Wrapping up" },
      body: {
        es: "La IA acelera el trabajo, pero la responsabilidad sigue siendo mía. Brokk es la forma en que intento sostener las dos cosas.",
        en: "AI speeds up the work, but the responsibility stays mine. Brokk is how I try to hold on to both.",
      },
    },
  ],
};

export const t = {
  nav: {
    home: { es: "Inicio", en: "Home" },
    skills: { es: "Stack", en: "Stack" },
    projects: { es: "Proyectos", en: "Projects" },
    services: { es: "Servicios", en: "Services" },
    blog: { es: "Blog", en: "Blog" },
    contact: { es: "Contáctame", en: "Contact" },
    toggleLanguage: { es: "Cambiar idioma", en: "Toggle language" },
  },
  hero: {
    badge: { es: "Disponible · remoto desde Buenos Aires", en: "Available · remote from Buenos Aires" },
    role: { es: "Semi Senior Full-Stack Developer", en: "Semi Senior Full-Stack Developer" },
    name: "Daniel Cordero",
    intro: {
      es: "Construyo productos web y móviles de punta a punta con React, Next.js, React Native, Node.js y NestJS. +10 proyectos entregados, foco en rendimiento y SEO, y desarrollo asistido por IA con Claude Code.",
      en: "I build web and mobile products end to end with React, Next.js, React Native, Node.js and NestJS. 10+ projects shipped, a focus on performance and SEO, and AI-assisted development with Claude Code.",
    },
    ctaPrimary: { es: "Hablemos", en: "Let's talk" },
    ctaSecondary: { es: "Ver proyectos", en: "View projects" },
    stats: [
      { value: "4+", label: { es: "Años de experiencia", en: "Years of experience" } },
      { value: "20+", label: { es: "Tecnologías", en: "Technologies" } },
      { value: "5", label: { es: "Proyectos destacados", en: "Featured projects" } },
    ],
  },
  skills: {
    eyebrow: { es: "Con lo que trabajo", en: "What I work with" },
    title: { es: "Stack tecnológico", en: "Tech stack" },
    subtitle: {
      es: "Tecnologías y herramientas que uso a diario para construir productos web y móviles, del frontend en TypeScript a las APIs y bases de datos.",
      en: "The technologies and tools I use day to day to build web and mobile products, from TypeScript frontend to APIs and databases.",
    },
  },
  servicesSection: {
    eyebrow: { es: "Servicios", en: "Services" },
    title: { es: "Cómo puedo ayudarte", en: "How I can help" },
    subtitle: {
      es: "Acompaño tu producto de principio a fin: de la interfaz a la lógica del servidor y la puesta en producción.",
      en: "I support your product end to end: from the interface to server logic and going live.",
    },
  },
  approach: {
    eyebrow: { es: "Cómo construyo", en: "How I build" },
    title: { es: "Arquitectura & ingeniería", en: "Architecture & engineering" },
    subtitle: {
      es: "Principios que aplico para entregar software robusto, rápido y fácil de mantener.",
      en: "Principles I apply to ship software that is robust, fast and easy to maintain.",
    },
  },
  projects: {
    eyebrow: { es: "Trabajo seleccionado", en: "Selected work" },
    title: { es: "Proyectos destacados", en: "Featured projects" },
    subtitle: {
      es: "Productos para clientes y proyectos propios que he desarrollado de extremo a extremo.",
      en: "Client products and side projects I've built end to end.",
    },
    featured: { es: "Proyecto destacado", en: "Featured project" },
    visit: { es: "Visitar sitio", en: "Visit site" },
  },
  blog: {
    eyebrow: { es: "Blog", en: "Blog" },
    title: { es: "Lo que escribo", en: "What I write" },
    subtitle: {
      es: "Notas sobre cómo trabajo.",
      en: "Notes on how I work.",
    },
    read: { es: "Leer artículo", en: "Read article" },
    back: { es: "Volver al portafolio", en: "Back to portfolio" },
  },
  contact: {
    eyebrow: { es: "Contacto", en: "Contact" },
    title: { es: "Hablemos", en: "Let's talk" },
    subtitle: {
      es: "¿Tienes un proyecto o una vacante en mente? Elige el canal que prefieras y te respondo en menos de 24 horas.",
      en: "Got a project or a role in mind? Pick your preferred channel and I'll get back to you within 24 hours.",
    },
    copy: { es: "Copiar", en: "Copy" },
    copied: { es: "Copiado", en: "Copied" },
  },
  footer: {
    tagline: {
      es: "Semi Senior Full-Stack Developer. Construyo productos web escalables con foco en rendimiento, arquitectura e IA.",
      en: "Semi Senior Full-Stack Developer. I build scalable web products focused on performance, architecture and AI.",
    },
    navTitle: { es: "Navegación", en: "Navigation" },
    contactTitle: { es: "Contacto", en: "Contact" },
    socialTitle: { es: "Redes", en: "Social" },
    badge: { es: "Disponible · remoto desde Buenos Aires", en: "Available · remote from Buenos Aires" },
    built: { es: "Hecho con Next.js & cuidado por el detalle.", en: "Built with Next.js & care for the details." },
    rights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
    backToTop: { es: "Volver arriba", en: "Back to top" },
  },
};
