// ==============================================
// PROYECTOS DESTACADOS
// ==============================================

import type { Project } from "../types/portfolio";

export const projectsData: Project[] = [
  {
    title: "Plataforma de bodas (Frontend)",
    description:
      "Plataforma con frontend, backend y base de datos para visualizar el evento, confirmar asistencia, enviar mensajes y consultar el mapa del lugar.",
    image:
      "https://res.cloudinary.com/df3b2ec0h/image/upload/v1785439790/wedding_midb2z.webp",
    tags: [
      { text: "PostgreSQL" },
      { text: "Express.js" },
      { text: "Angular" },
      { text: "TypeScript" },
      { text: "Tailwind" },
      { text: "Node.js" },
    ],
    github: "https://github.com/JuanSamayoa/my-wedding-website",
  },
  {
    title: "Sistema de Recursos Humanos (Desktop)",
    description:
      "Aplicación de escritorio para gestionar empleados, vacaciones, solicitudes, permisos especiales, licencias de ley y reportes con control de perfiles.",
    image:
      "https://res.cloudinary.com/df3b2ec0h/image/upload/v1785439772/humanresources_tqjseu.webp",
    tags: [
      { text: "Java" },
      { text: "Microsoft SQL Server" },
      { text: "Swing" },
    ],
    github: "https://github.com/JuanSamayoa/SistemaRecursosHumanos",
  },
  {
    title: "Plataforma de bodas (Backend)",
    description:
      "Aplicación backend desarrollada en Next.js con PostgreSQL, autenticación y autorización de usuarios, y un sistema de roles para gestionar permisos.",
    image:
      "https://res.cloudinary.com/df3b2ec0h/image/upload/v1785439791/wedding-backend_l1rjqs.webp",
    tags: [{ text: "Next.js" }, { text: "REST API" }, { text: "PostgreSQL" }],
    github: "https://github.com/JuanSamayoa/my-wedding-database",
  },
  {
    title: "Frontend de Gestión de Agentes",
    description:
      "Interfaz desarrollada en Angular para la gestión interna de agentes bancarios, venta de productos, emisión de tarjetas de débito, visualización de comisiones y módulo administrativo.",
    image:
      "https://res.cloudinary.com/df3b2ec0h/image/upload/v1785439771/agents_s4tsoq.webp",
    tags: [{ text: "Angular" }, { text: "TypeScript" }, { text: "Tailwind" }],
  },
  {
    title: "Proyecto musical con Java",
    description:
      "Proyecto musical que utiliza autómatas finitos, expresiones regulares y gramáticas para generar melodías y ritmos de forma programática.",
    image:
      "https://res.cloudinary.com/df3b2ec0h/image/upload/v1785439789/javamusic_iwipuq.webp",
    tags: [{ text: "Java" }, { text: "Swing" }],
    github: "https://github.com/JuanSamayoa/Proyecto-Final-Automatas",
  },
  {
    title: "Lumen",
    description:
      "Reproductor multimedia multipropósito con interfaz moderna y fluida, enfocado en rendimiento y experiencia de usuario.",
    image: "/assets/projects/lumen-placeholder.svg",
    tags: [
      { text: "Svelte" },
      { text: "JavaScript" },
      { text: "HTML5" },
      { text: "CSS3" },
    ],
    github: "https://github.com/JuanSamayoa/Lumen",
    link: "https://lumen-tawny-theta.vercel.app/",
  },
  {
    title: "MoneyTrack",
    description:
      "Rastreador de gastos personales offline-first con gestión de metas de ahorro, gráficas interactivas, importación/exportación de datos y persistencia en LocalStorage.",
    image: "/assets/projects/moneytrack-placeholder.svg",
    tags: [
      { text: "JavaScript ES" },
      { text: "HTML5" },
      { text: "CSS3" },
      { text: "Chart.js" },
      { text: "LocalStorage" },
      { text: "Vite" },
      { text: "GitHub Actions" },
    ],
    github: "https://github.com/JuanSamayoa/MoneyTrack",
    // Sin demo desplegada aparte: la UI evita duplicar el botón de repositorio.
    link: "https://github.com/JuanSamayoa/MoneyTrack",
  },
];
