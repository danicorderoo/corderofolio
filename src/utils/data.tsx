import { useTranslation } from "@/hooks/useTranslation";
import { Skill } from "@/types/@types";
import { Icon } from "@iconify/react/dist/iconify.js";

export const SKILLS: Skill[] = [
        {
            name: "React",
            icon: (props) => <Icon icon="mdi:react" {...props} />,
            level: 90,
            years: 4,
            keywords: ["Hooks", "Context", "Redux", "Zustand"],
        },
        {
            name: "Next.js",
            icon: (props) => <Icon icon="teenyicons:nextjs-outline" {...props} />,
            level: 85,
            years: 3,
            keywords: ["App Router", "SSR", "API Routes"],
        },
        {
            name: "TypeScript",
            icon: (props) => <Icon icon="devicon:typescript" {...props} />,
            level: 80,
            years: 3,
            keywords: ["Interfaces", "Generics", "Type Inference"],
        },
        {
            name: "Node.js",
            icon: (props) => <Icon icon="devicon:nodejs" {...props} />,
            level: 75,
            years: 3,
            keywords: ["Express", "REST APIs", "JWT"],
        },
        {
            name: "Tailwind CSS",
            icon: (props) => <Icon icon="devicon:tailwindcss" {...props} />,
            level: 85,
            years: 3,
            keywords: ["Utility-first", "Responsive", "Dark Mode"],
        },
        {
            name: "JavaScript",
            icon: (props) => <Icon icon="devicon:javascript" {...props} />,
            level: 90,
            years: 4,
            keywords: ["ES6+", "Async/Await", "DOM"],
        },
        {
            name: "PostgreSQL",
            icon: (props) => <Icon icon="devicon:postgresql" {...props} />,
            level: 70,
            years: 4,
            keywords: ["Schemas", "Relations", "Queries"],
        },
        {
            name: "MongoDB",
            icon: (props) => <Icon icon="devicon:mongodb" {...props} />,
            level: 65,
            years: 3,
            keywords: ["Aggregation", "Mongoose", "NoSQL"],
        },
        {
            name: "NestJS",
            icon: (props) => <Icon icon="devicon:nestjs" {...props} />,
            level: 60,
            years: 1,
            keywords: ["Modules", "Microservices", "Decorators"],
        },
        {
            name: "Git",
            icon: (props) => <Icon icon="devicon:git" {...props} />,
            level: 80,
            years: 4,
            keywords: ["GitFlow", "Rebase", "CI/CD"],
        },
        {
            name: "Remix",
            icon: (props) => <Icon icon="simple-icons:remix" {...props} />,
            level: 65,
            years: 1,
            keywords: ["Loaders", "Actions", "Nested Routes"],
        },
        {
            name: "Docker",
            icon: (props) => <Icon icon="devicon:docker" {...props} />,
            level: 50,
            years: 1,
            keywords: ["Containers", "Images", "Compose"],
        }
    ];

export const getProjectsData = () => ({
  // Datos en bruto que no necesitan traducción
  images: {
    realSeguros: "/real_seguros.png",
    viveplus: "/viveplus.png",
    theSims: "/the-sims.png",
  },
  links: {
    whatsapp: "https://wa.me/+584129008319",
    email: "mailto:soydcordero@gmail.com",
    linkedin: "https://www.linkedin.com/in/dcordero-ing",
  },
  data: {
    name: "Daniel Cordero",
  },
});

// Componente que usa traducciones
export const useTranslatedData = () => {
  const { t } = useTranslation();

  return {
    DATA_ABOUTS: [
      {
        key: 1,
        image:
          "https://upload.wikimedia.org/wikipedia/commons/3/30/React_Logo_SVG.svg",
        link: "contact",
        text: t?.about.frontend.text,
        title: t?.about.frontend.title,
      },
      {
        key: 2,
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/NestJS.svg",
        link: "contact",
        text: t?.about.backend.text,
        title: t?.about.backend.title,
      },
      {
        key: 3,
        image:
          "https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg",
        link: "contact",
        text: t?.about.wordpress.text,
        title: t?.about.wordpress.title,
      },
    ],
    DATA_PROJECTS: [
      {
        key: 3,
        image: "/real_seguros.png",
        link: "https://real-seguros.com/",
        text: t?.projects.real_seguros.text,
        title: t?.projects.real_seguros.title,
      },
      {
        key: 2,
        image: "/viveplus.png",
        link: "https://viveplus.vercel.app/user/product-menu/home",
        text: t?.projects.viveplus.text,
        title: t?.projects.viveplus.title,
      },
      {
        key: 1,
        image: "/the-sims.png",
        link: "https://thesims-stations.vercel.app/",
        text: t?.projects.the_sims.text,
        title: t?.projects.the_sims.title,
      },
    ],
    DATA_CONTACTS: [
      {
        key: 1,
        image: "mdi:whatsapp",
        link: "https://wa.me/+584129008319",
        text: t?.contact.whatsapp.text,
        title: t?.contact.whatsapp.title,
        cta: t?.contact.whatsapp.cta,
      },
      {
        key: 2,
        image: "mdi:alternate-email",
        link: "mailto:soydcordero@gmail.com", // Reemplaza con tu email
        text: t?.contact.email.text,
        title: t?.contact.email.title,
        cta: t?.contact.email.cta,
      },
      {
        key: 3,
        image: "mdi:linkedin",
        link: "https://www.linkedin.com/in/dcordero-ing", // Reemplaza con tu perfil
        text: t?.contact.linkedin.text,
        title: t?.contact.linkedin.title,
        cta: t?.contact.linkedin.cta,
      },
    ],
  };
};
