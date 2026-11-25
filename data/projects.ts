import {
  Bot,
  CalendarCheck,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type Shot = {
  caption: string;
  color: string;
  src?: string;
};

type ProjectBase = {
  slug: string;
  title: string;
  description: string;
  role: string;
  stack: string[];
  year: string;
  color: string;
  url?: string;
  gallery?: Shot[];
};

export type SoftwareProject = ProjectBase & {
  kind: "software";
  category: string;
};

export type Automation = ProjectBase & {
  kind: "automation";
  icon: LucideIcon;
};

export type Project = SoftwareProject | Automation;

// Proyectos reales de AGM Software Agency.
export const softwareProjects: SoftwareProject[] = [
  {
    kind: "software",
    slug: "laboratorio-eislab",
    title: "Laboratorio Clínico EisLab",
    category: "Plataforma médica & IA",
    year: "2026",
    description:
      "Plataforma web médica con catálogo interactivo de exámenes clínicos, asistente virtual con Inteligencia Artificial para responder dudas de pacientes en tiempo real e integración con WhatsApp para agendar tomas de muestra.",
    role: "Diseño y desarrollo Full-Stack",
    stack: [],
    color: "#0284c7",
    url: "https://laboratorioeislab.com",
    gallery: [
      {
        caption: "Portada principal: propuesta de valor y catálogo de servicios",
        color: "#0f262e",
        src: "/projects/eislab-hero.png",
      },
      {
        caption: "Catálogo interactivo de exámenes y perfiles clínicos",
        color: "#0c3833",
        src: "/projects/eislab-exams.png",
      },
      {
        caption: "Asistente virtual de Inteligencia Artificial para consultas",
        color: "#153540",
        src: "/projects/eislab-ai.png",
      },
      {
        caption: "Canales de atención, ubicación y contacto directo",
        color: "#07161b",
        src: "/projects/eislab-contact.png",
      },
    ],
  },
  {
    kind: "software",
    slug: "centro-comercial-sacramento",
    title: "Centro Comercial Sacramento",
    category: "Sistema administrativo",
    year: "2026",
    description:
      "Sistema web que reemplazó las hojas de cálculo con las que se administraba el centro comercial: locales, pagos de alquiler, servicios básicos, egresos, caja chica y manejo multimoneda, con roles de administrador y operadores.",
    role: "Diseño y desarrollo Full-Stack",
    stack: [],
    color: "#e8703a",
    gallery: [
      {
        caption: "Servicios básicos: facturas filtradas por proveedor, año y mes",
        color: "#0f262e",
        src: "/projects/sacramento.svg",
      },
      {
        caption: "Control de alquileres, locales y estados de pago",
        color: "#c85a28",
      },
      {
        caption: "Caja chica, egresos y balance multimoneda",
        color: "#153540",
      },
    ],
  },
  {
    kind: "software",
    slug: "caracas-culinary-campus",
    title: "Caracas Culinary Campus",
    category: "Plataforma educativa",
    year: "2026",
    description:
      "Plataforma institucional para el instituto de estudios superiores gastronómicos en alianza con la Universidad Monteávila: catálogo de programas, diplomados profesionales y sistema de admisión e información online.",
    role: "Diseño y desarrollo web",
    stack: [],
    color: "#d97706",
    url: "https://caracasculinarycampus.com",
    gallery: [
      {
        caption: "Portada principal: admisiones abiertas y alianza académica",
        color: "#0d1a42",
        src: "/projects/ccc-hero.png",
      },
      {
        caption: "Diplomados y certificaciones: catálogo interactivo por área",
        color: "#1f2438",
        src: "/projects/ccc-programs.jpg",
      },
      {
        caption: "Ficha académica de programa: modalidad, duración y postulación",
        color: "#051656",
        src: "/projects/ccc-course.png",
      },
      {
        caption: "Nuestros eventos en acción: galería y servicios gastronómicos",
        color: "#0d1a42",
        src: "/projects/ccc-events.jpg",
      },
      {
        caption: "Contacto, ubicación en campus y atención directa al postulante",
        color: "#051656",
        src: "/projects/ccc-contact.jpg",
      },
    ],
  },
  {
    kind: "software",
    slug: "lorenzo-broker",
    title: "Lorenzo Broker",
    category: "Plataforma de membresía & Academia",
    year: "2026",
    description:
      "Plataforma de membresía y academia para comunidad de inversión y trading en español: área privada de alumnos con cursos por niveles, clases en video, biblioteca de PDFs, suscripciones automatizadas y contenido editable en vivo.",
    role: "Diseño y desarrollo Full-Stack",
    stack: [],
    color: "#00b09a",
    url: "https://lorenzobroker.com",
    gallery: [
      {
        caption: "Portada principal: video de bienvenida y acceso a la plataforma",
        color: "#0b261e",
        src: "/projects/lorenzo-cover.jpg",
      },
      {
        caption: "Propuesta de valor y comunidad de inversión en español",
        color: "#0b261e",
        src: "/projects/lorenzo-hero.png",
      },
      {
        caption: "Educación continua: catálogo de cursos, clases grabadas y biblioteca PDF",
        color: "#112224",
        src: "/projects/lorenzo-courses.png",
      },
      {
        caption: "Ideas de inversión, reportes diarios de mercado y copytrading",
        color: "#0f262e",
        src: "/projects/lorenzo-signals.png",
      },
      {
        caption: "Planes de suscripción mensual y anual con acceso automatizado",
        color: "#13634d",
        src: "/projects/lorenzo-pricing.png",
      },
    ],
  },
  {
    kind: "software",
    slug: "conectasalud",
    title: "ConectaSalud",
    category: "Plataforma humanitaria",
    year: "2026",
    description:
      "Plataforma que conecta al personal médico que necesita insumos con los centros de acopio y los voluntarios que pueden conseguirlos: roles, niveles de urgencia y seguimiento para que nadie duplique el esfuerzo. Avalada por la UCV, con más de 4.000 solicitudes procesadas.",
    role: "Diseño y desarrollo de plataforma",
    stack: [],
    color: "#0c6e62",
    gallery: [
      {
        caption: "Guía de uso: cómo participa cada rol en la plataforma",
        color: "#0c3833",
        src: "/projects/conectasalud.svg",
      },
      {
        caption: "Tablero de solicitudes médicas por nivel de urgencia",
        color: "#095249",
      },
      {
        caption: "Coordinación entre centros de acopio y voluntarios",
        color: "#12313b",
      },
    ],
  },
];

export const automations: Automation[] = [
  {
    kind: "automation",
    slug: "publicador-automatico-instagram",
    title: "Publicación Automática en Instagram con IA",
    year: "2026",
    description:
      "Sistema autónomo que genera copys persuasivos, diseña carruseles y programa publicaciones en Instagram en los horarios de mayor impacto comercial.",
    role: "Generación de Contenido & Social Media IA",
    stack: [],
    icon: Sparkles,
    color: "#e8703a",
  },
  {
    kind: "automation",
    slug: "motor-recomendaciones-ia",
    title: "Motor de IA para Recomendaciones Personalizadas",
    year: "2026",
    description:
      "Módulo inteligente que analiza el historial de compras y hábitos del cliente para sugerir productos afines en tiempo real, aumentando el ticket promedio y la recurrencia.",
    role: "Inteligencia Predictiva & E-commerce",
    stack: [],
    icon: Bot,
    color: "#5ec2cc",
  },
  {
    kind: "automation",
    slug: "agendador-citas-whatsapp",
    title: "Agendamiento & Recordatorios en WhatsApp",
    year: "2026",
    description:
      "Sistema de reservas para consultorios, clínicas y salones que bloquea horarios en Google Calendar y envía recordatorios interactivos 24h y 2h antes, reduciendo las inasistencias drásticamente.",
    role: "Automatización de Operaciones",
    stack: [],
    icon: CalendarCheck,
    color: "#22c55e",
  },
  {
    kind: "automation",
    slug: "sync-precios-inventario-multimoneda",
    title: "Actualizador de Precios Multimoneda (Tasa BCV)",
    year: "2026",
    description:
      "Disparador diario que consulta la tasa oficial al publicarse, recalcula miles de precios en Bolívares y actualiza en segundos la tienda web y catálogo de WhatsApp.",
    role: "Automatización Cloud & Finanzas",
    stack: [],
    icon: TrendingUp,
    color: "#f59e0b",
  },
];

export const projects: Project[] = [...softwareProjects, ...automations];

const PLACEHOLDER_SHOTS: Array<{ caption: string; mix: string }> = [
  { caption: "Vista principal", mix: "100%, transparent" },
  { caption: "Detalle de interfaz", mix: "78%, #050810" },
  { caption: "Versión mobile", mix: "72%, #ffffff" },
];

export function coverShot(project: Project): Shot | undefined {
  return project.gallery?.find((shot) => Boolean(shot.src));
}

export function galleryFor(project: Project): Shot[] {
  if (project.gallery && project.gallery.length > 0) return project.gallery;

  return PLACEHOLDER_SHOTS.map(({ caption, mix }) => ({
    caption,
    color: `color-mix(in oklab, ${project.color} ${mix})`,
  }));
}

export function nextProject(project: Project, siblings: Project[]): Project {
  const index = siblings.findIndex((p) => p.slug === project.slug);
  return siblings[(index + 1) % siblings.length];
}
