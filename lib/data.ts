export const profile = {
  name: "Armando Ángel Zárate",
  role: "Senior Frontend Developer & Tech Lead",
  phone: "(It) +39 344 715 8981",
  email: "zar.armandoangel@gmail.com",
  linkedin: "@aazarate",
  summary:
    "Frontend Developer con 5+ años de experiencia especializado en React y Next.js. Enfocado en construir interfaces escalables, de alto rendimiento y accesibles. Experiencia en arquitectura frontend, SSR y estado; también manejo backend con Node.js, Express y PostgreSQL. Apasionado por el clean code, la colaboración y la mejora continua.",
  highlights: [
    "React 19",
    "Next.js 14",
    "Framer Motion",
    "Rendimiento • Lazy & Split",
  ],
}

export const experiences: Experience[] = [
  {
    id: 0,
    company: "Dux Software",
    role: "Team Leader — Ssr Front-End Developer",
    period: "Febrero 2024 — Presente",
    description: "Migré el CRM corporativo a ReactJS 19 y NextJS 14 con SSR y Atomic Design.",
    bullets: [
      "Migré el CRM corporativo a ReactJS 19 y NextJS 14 con SSR y Atomic Design.",
      "Definí el scaffolding para una arquitectura escalable.",
      "Integré y extendí PrimeReact mediante componentes custom.",
      "Optimicé UI/UX, accesibilidad y performance (Lazy Loading, Code Splitting).",
      "Lideré el proceso de migración y la capacitación del equipo.",
      "Colaboré con Producto para desglosar requerimientos y planificar.",
      "Gestión en Jira y liderazgo técnico (coaching, selección de talento).",
    ],
    tags: ["React", "Next.js", "SSR", "PrimeReact", "Atomic Design", "Jira", "Leadership"],
    logo: "/images/dux.png",
    color: "#0864EB"
  },
  {
    id: 1,
    company: "Mercado Libre",
    role: "Front-End Ssr Developer",
    period: "Noviembre 2021 — Febrero 2024",
    description: "Refactoricé y optimicé el módulo “Beneficios” en Mercado Pago con análisis de flujo de datos.",
    bullets: [
      "Refactoricé y optimicé el módulo “Beneficios” en Mercado Pago con análisis de flujo de datos.",
      "Mejoré código y performance aplicando buenas prácticas y metodologías.",
      "Desarrollé WebViews en React integradas en la app nativa de Mercado Pago.",
      "Formé a nuevos integrantes en React, JS, CSS y herramientas internas.",
      "Sumé documentación técnica para estandarizar procesos y mantenibilidad.",
      "Mejoré retención y UX en “Beneficios” dentro del ecosistema de tooling.",
      "Capacitación continua en ciberseguridad (XSS, SQLi, DI, CSRF) y testing.",
    ],
    tags: ["React", "WebView", "Performance", "Onboarding", "Security", "Testing"],
    logo: "/images/ml.png",
    color: "#FFE500"
  },
  {
    id: 2,
    company: "Pluriza",
    role: "Front-End Developer",
    period: "Julio 2021 — Octubre 2024",
    description: "Desarrollé una tienda online para venta de productos.",
    bullets: [
      "Desarrollé una tienda online para venta de productos.",
      "Genere componentes reutilizables con Reactjs y pure css.",
      "Desarrolle funcionalidades nuevas para mejorar laexperiencia de compra.",
      "Sumé documentación técnica para estandarizar procesos y mantenibilidad.",
      "Implemente un chat interno para la comunicación entre clientes y administradores.",
    ],
    tags: ["React", "WebView", "Performance", "Onboarding", "Security", "Testing"],
    logo: "/images/pluriza.png",
    color: "#FFFFFF"
  },
  {
    id: 3,
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Enero 2020 — Junio 2021",
    description: "Desarrollé aplicaciones web completas desde cero usando React y Node.js.",
    bullets: [
      "Desarrollé aplicaciones web completas desde cero usando React y Node.js.",
      "Implementé sistemas de autenticación y autorización con JWT.",
      "Creé APIs RESTful con Express y bases de datos PostgreSQL.",
      "Trabajé con clientes internacionales en proyectos de e-commerce.",
      "Optimicé performance y SEO para mejorar la experiencia del usuario.",
      "Mantuve y actualicé aplicaciones legacy con tecnologías modernas.",
    ],
    tags: ["React", "Node.js", "PostgreSQL", "JWT", "E-commerce", "SEO"],
    logo: "/images/freelance.png",
    color: "#0B6C29"
  },
];

export type Experience = {
  id: number
  company: string
  role: string
  period: string
  description: string
  bullets: string[]
  tags?: string[]
  logo?: string
  color?: string
}

export const skills = {
  frontendArchitecture: [
    "React", "Next.js", "TypeScript", "Scalable Frontend Architecture", "Atomic Design", "SSR", "State Management (Redux, Zustand)"
  ],
  ux: [
    "Design System", "Responsive Design", "Figma", "Animations (Framer Motion, GSAP)"
  ],
  backendIntegration: [
    "Node.js", "Express", "PostgreSQL", "Sequelize", "API Design", "Monitoring (New Relic)"
  ],
  engineeringPractices: [
    "GitFlow", "Code Reviews", "Testing (Jest, Cypress)", "CI/CD (Docker, Jenkins)"
  ],
  leadershipCollaboration: [
    "Team Leadership", "Hiring & Onboarding", "Cross-team Collaboration", "Technical Mentoring"
  ],
  experienciaIA: [
    "ChatGPT", "Claude", "Cursor AI", "Agentes IA", "Gemini", "CLI", "v0"
  ],
} as const

export const projects = [
  {
    title: "CRM Enterprise — Migración a Next.js 14",
    description:
      "Arquitectura SSR con Atomic Design, lazy routes y code splitting. Mejora de rendimiento y accesibilidad.",
    tags: ["Next.js", "React", "SSR", "Atomic Design"],
    href: "#",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Beneficios — Mercado Pago WebView",
    description:
      "Refactor y optimización del módulo, incrementando retención y mejorando la experiencia.",
    tags: ["React", "WebView", "Performance"],
    href: "#",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Design System — PrimeReact Extendido",
    description:
      "Componentes extendidos con tokens, variaciones y documentación técnica.",
    tags: ["PrimeReact", "Design System", "Docs"],
    href: "#",
    image: "/placeholder.svg?height=400&width=600",
  },
]