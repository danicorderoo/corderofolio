export type Lang = "es" | "en";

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
      "Hooks & Context",
      "Zustand / Redux",
      "Next.js (SSR · SSG · ISR)",
      "Tailwind CSS",
    ],
  },
  {
    icon: "server",
    color: "#3DDAD7",
    title: { es: "Backend & APIs", en: "Backend & APIs" },
    items: ["Node.js", "NestJS", "REST APIs", "GraphQL", "OAuth 2.0 / JWT", "Clean Architecture & DDD", "Swagger UI"],
  },
  {
    icon: "sparkles",
    color: "#9B5DE5",
    title: { es: "IA & Agentes", en: "AI & Agents" },
    items: [
      "Claude (Anthropic)",
      "MCP (Model Context Protocol)",
      "AI Skills / Tools",
      "Integración de LLMs",
      "Prompt Engineering",
    ],
  },
  {
    icon: "cloud",
    color: "#FF8552",
    title: { es: "AWS & Cloud", en: "AWS & Cloud" },
    items: ["Lambda", "EventBridge", "SQS / SNS", "DynamoDB",],
  },
  {
    icon: "database",
    color: "#FFD23F",
    title: { es: "Bases de datos", en: "Databases" },
    items: ["PostgreSQL", "MongoDB", "DynamoDB"],
  },
  {
    icon: "settings",
    color: "#FF4FA3",
    title: { es: "DevOps & IaC", en: "DevOps & IaC" },
    items: ["Docker", "Kubernetes", "Terraform", "CI/CD", "NewRelic"],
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
    title: { es: "Backend escalable", en: "Scalable backend" },
    desc: {
      es: "APIs GraphQL y REST con NestJS y Node.js bajo Clean Architecture y DDD, con autenticación OAuth 2.0 / JWT y comunicación event-driven entre microservicios.",
      en: "GraphQL and REST APIs with NestJS and Node.js under Clean Architecture and DDD, with OAuth 2.0 / JWT auth and event-driven communication between microservices.",
    },
    stack: ["NestJS", "GraphQL", "REST", "PostgreSQL"],
  },
  {
    icon: "cloud",
    color: "#FF8552",
    title: { es: "Cloud & DevOps", en: "Cloud & DevOps" },
    desc: {
      es: "Soluciones cloud-native en AWS (Lambda, SQS/SNS, DynamoDB) con infraestructura como código, contenedores en Docker/Kubernetes y entrega continua observable en producción.",
      en: "Cloud-native solutions on AWS (Lambda, SQS/SNS, DynamoDB) with infrastructure as code, Docker/Kubernetes containers and observable continuous delivery in production.",
    },
    stack: ["AWS", "Docker", "Terraform", "CI/CD"],
  },
];

export const principles: Principle[] = [
  {
    icon: "boxes",
    color: "#FF4FA3",
    title: { es: "Clean Architecture & DDD", en: "Clean Architecture & DDD" },
    desc: {
      es: "Diseño por dominios con límites claros entre capas: la lógica de negocio queda aislada de frameworks e infraestructura, fácil de testear y de evolucionar.",
      en: "Domain-oriented design with clear boundaries between layers: business logic stays isolated from frameworks and infrastructure — easy to test and evolve.",
    },
    tags: ["Bounded Contexts", "SOLID", "Testabilidad"],
  },
  {
    icon: "workflow",
    color: "#3DDAD7",
    title: { es: "Event-Driven & Microservicios", en: "Event-Driven & Microservices" },
    desc: {
      es: "Servicios desacoplados que se comunican de forma asíncrona con colas y eventos (SQS, SNS, EventBridge), tolerantes a fallos y escalables de forma independiente.",
      en: "Decoupled services that communicate asynchronously via queues and events (SQS, SNS, EventBridge), fault-tolerant and independently scalable.",
    },
    tags: ["SQS / SNS", "EventBridge", "Desacoplamiento"],
  },
  {
    icon: "cloud",
    color: "#FF8552",
    title: { es: "Cloud-Native en AWS", en: "Cloud-Native on AWS" },
    desc: {
      es: "Cómputo serverless y gestionado (Lambda, ECS/EKS) con caché en ElastiCache y datos en DynamoDB/PostgreSQL, todo provisionado con Terraform o CloudFormation.",
      en: "Serverless and managed compute (Lambda, ECS/EKS) with ElastiCache caching and DynamoDB/PostgreSQL data, all provisioned with Terraform or CloudFormation.",
    },
    tags: ["Serverless", "IaC", "Auto-scaling"],
  },
  {
    icon: "activity",
    color: "#FFD23F",
    title: { es: "Observabilidad & CI/CD", en: "Observability & CI/CD" },
    desc: {
      es: "Pipelines de entrega continua hacia producción con métricas, trazas y alertas en NewRelic para detectar y resolver incidentes antes de que impacten al usuario.",
      en: "Continuous delivery pipelines to production with metrics, traces and alerts in NewRelic to catch and resolve incidents before they reach the user.",
    },
    tags: ["NewRelic", "GitHub Actions", "Métricas"],
  },
];

export const projects: Project[] = [
  {
    title: "Real Seguros",
    tagline: { es: "Plataforma de cotización", en: "Insurance quoting platform" },
    desc: {
      es: "Plataforma de cotización de seguros con comparador de pólizas en tiempo real, pensada para acelerar la toma de decisiones del cliente.",
      en: "Insurance quoting platform with a real-time policy comparator, designed to speed up the customer's decision-making.",
    },
    highlights: [
      { es: "Me encargué del backend e infraestructura: API REST, base de datos y caché Redis", en: "Owned the backend and infrastructure: REST API, database and Redis cache" },
      { es: "Construí el comparador de pólizas en tiempo real", en: "Built the real-time policy comparator" },
    ],
    stack: ["React", "Node.js", "REST API", "Redis"],
    url: "https://real-seguros.com",
    accent: "#3DDAD7",
    image: "/projects/Real-seguros.png",
  },
  {
    title: "VivePlus",
    tagline: { es: "App de bienestar corporativo", en: "Corporate wellness app" },
    desc: {
      es: "Aplicación de bienestar corporativo en Next.js con catálogo de servicios de salud, renderizado híbrido SSR/SSG para máximo rendimiento y SEO.",
      en: "Corporate wellness app in Next.js with a health-services catalog and hybrid SSR/SSG rendering for top performance and SEO.",
    },
    highlights: [
      { es: "Manejé todo el frontend en Next.js con renderizado SSR + ISR", en: "Handled the entire frontend in Next.js with SSR + ISR rendering" },
      { es: "Catálogo de servicios con TypeScript end-to-end y UI responsiva", en: "Services catalog with end-to-end TypeScript and responsive UI" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "SSR"],
    url: "https://viveplus.vercel.app",
    accent: "#FFD23F",
    image: "/projects/VivePlus.png",
  },
  {
    title: "BLCK",
    tagline: { es: "E-commerce de ropa urbana", en: "Urban clothing e-commerce" },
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
    tagline: { es: "Plataforma de garantía de rentas", en: "Rent guarantee platform" },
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
    value: "+58 412 900 8319",
    note: { es: "Consultas rápidas · respuesta < 24h", en: "Quick queries · reply < 24h" },
    href: "https://wa.me/584129008319",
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

export const marqueeStack = [
  "React",
  "Next.js",
  "NestJS",
  "TypeScript",
  "AWS",
  "GraphQL",
  "Docker",
  "PostgreSQL",
  "Claude · MCP",
];

export const t = {
  marqueeCta: {
    es: ["Hablemos", "Disponible remoto", "Full-Stack", "Open to work"],
    en: ["Let's talk", "Available remote", "Full-Stack", "Open to work"],
  },
  nav: {
    home: { es: "Inicio", en: "Home" },
    skills: { es: "Stack", en: "Stack" },
    projects: { es: "Proyectos", en: "Projects" },
    services: { es: "Servicios", en: "Services" },
    contact: { es: "Contáctame", en: "Contact" },
  },
  hero: {
    badge: { es: "Disponible · remoto LATAM", en: "Available · remote LATAM" },
    role: { es: "Semi Senior Full-Stack Developer", en: "Semi Senior Full-Stack Developer" },
    name: "Daniel Cordero",
    intro: {
      es: "Construyo soluciones full-stack con React, Next.js, NestJS y AWS, aplicando Clean Architecture, DDD y arquitecturas event-driven. Además integro IA y agentes en productos reales — Claude de Anthropic, MCP y AI Skills.",
      en: "I build full-stack solutions with React, Next.js, NestJS and AWS, applying Clean Architecture, DDD and event-driven architectures. I also integrate AI and agents into real products — Anthropic's Claude, MCP and AI Skills.",
    },
    ctaPrimary: { es: "Hablemos", en: "Let's talk" },
    ctaSecondary: { es: "Ver proyectos", en: "View projects" },
    stats: [
      { value: "4+", label: { es: "Años de experiencia", en: "Years of experience" } },
      { value: "20+", label: { es: "Tecnologías", en: "Technologies" } },
      { value: "4", label: { es: "Proyectos destacados", en: "Featured projects" } },
    ],
  },
  skills: {
    eyebrow: { es: "Con lo que trabajo", en: "What I work with" },
    title: { es: "Stack tecnológico", en: "Tech stack" },
    subtitle: {
      es: "Tecnologías y herramientas que uso a diario para construir productos web, del frontend en TypeScript a la infraestructura en AWS.",
      en: "The technologies and tools I use day to day to build web products, from TypeScript frontend to AWS infrastructure.",
    },
  },
  servicesSection: {
    eyebrow: { es: "Servicios", en: "Services" },
    title: { es: "Cómo puedo ayudarte", en: "How I can help" },
    subtitle: {
      es: "Acompaño tu producto de principio a fin: del diseño de la interfaz a la lógica del servidor y el despliegue en la nube.",
      en: "I support your product end to end: from interface design to server logic and cloud deployment.",
    },
  },
  approach: {
    eyebrow: { es: "Cómo construyo", en: "How I build" },
    title: { es: "Arquitectura & ingeniería", en: "Architecture & engineering" },
    subtitle: {
      es: "Principios que aplico para entregar software robusto, observable y preparado para escalar en producción.",
      en: "Principles I apply to ship robust, observable software ready to scale in production.",
    },
  },
  projects: {
    eyebrow: { es: "Trabajo seleccionado", en: "Selected work" },
    title: { es: "Proyectos destacados", en: "Featured projects" },
    subtitle: {
      es: "Una muestra de productos reales que he diseñado y desarrollado de extremo a extremo.",
      en: "A selection of real products I've designed and built end to end.",
    },
    featured: { es: "Proyecto destacado", en: "Featured project" },
    visit: { es: "Visitar sitio", en: "Visit site" },
  },
  contact: {
    eyebrow: { es: "Contacto", en: "Contact" },
    title: { es: "Hablemos", en: "Let's talk" },
    subtitle: {
      es: "¿Tienes un proyecto o una vacante en mente? Elige el canal que prefieras y te respondo lo antes posible.",
      en: "Got a project or a role in mind? Pick your preferred channel and I'll get back to you as soon as possible.",
    },
  },
  footer: {
    tagline: {
      es: "Semi Senior Full-Stack Developer. Construyo productos web escalables con foco en rendimiento, arquitectura e IA.",
      en: "Semi Senior Full-Stack Developer. I build scalable web products focused on performance, architecture and AI.",
    },
    navTitle: { es: "Navegación", en: "Navigation" },
    contactTitle: { es: "Contacto", en: "Contact" },
    socialTitle: { es: "Redes", en: "Social" },
    badge: { es: "Disponible · remoto LATAM", en: "Available · remote LATAM" },
    built: { es: "Hecho con Next.js & cuidado por el detalle.", en: "Built with Next.js & care for the details." },
    rights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
  },
};
