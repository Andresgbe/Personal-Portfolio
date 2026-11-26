export type CourseAccessType = "free" | "paid" | "hybrid";
export type CourseLevel =
  | "Inicial"
  | "Intermedio"
  | "Avanzado"
  | "Todos los niveles";

export interface LessonResource {
  readonly label: string;
  readonly type: "pdf" | "template" | "repo" | "link";
  readonly url: string;
}

export interface CourseLesson {
  readonly id: string;
  readonly courseId: string;
  readonly slug: string;
  readonly moduleTitle: string;
  readonly title: string;
  readonly summary: string;
  readonly durationMinutes: number;
  readonly isFreePreview: boolean;
  readonly videoUrl?: string;
  readonly contentMd: string;
  readonly resources: readonly LessonResource[];
  readonly sortOrder: number;
}

export interface Course {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly category: string;
  readonly level: CourseLevel;
  readonly accessType: CourseAccessType;
  readonly priceUsd: number;
  readonly durationLabel: string;
  readonly color: string;
  readonly coverUrl?: string;
  readonly isPublished: boolean;
  readonly sortOrder: number;
  readonly lessons: readonly CourseLesson[];
}

export interface StudentEnrollment {
  readonly courseId: string;
  readonly accessLevel: "free" | "full";
  readonly status: "active" | "expired" | "revoked";
  readonly completedLessonIds: readonly string[];
}

export const ACCESS_BADGE_MAP: Record<
  CourseAccessType,
  { label: string; badgeClass: string }
> = {
  free: {
    label: "100% Gratuito",
    badgeClass: "border-emerald-400/35 bg-emerald-500/12 text-emerald-300",
  },
  hybrid: {
    label: "Módulos Gratis + Pro",
    badgeClass: "border-secondary/40 bg-secondary/12 text-secondary",
  },
  paid: {
    label: "Curso Pro · Con Módulos Gratis",
    badgeClass: "border-primary/40 bg-primary/12 text-primary",
  },
};

export const fallbackCourses: readonly Course[] = [
  {
    id: "course-whatsapp-ai",
    slug: "automatizacion-whatsapp-ia-negocios",
    title: "Automatización de WhatsApp & Agentes IA para Negocios",
    subtitle:
      "Construye flujos reales que responden clientes, califican prospectos y agendan citas 24/7 sin intervención manual.",
    description:
      "Aprende paso a paso cómo estructuramos en AGM Software Agency asistentes inteligentes conectados a WhatsApp, Google Calendar y hojas de gestión. Incluye módulo inicial 100% gratuito y módulos avanzados con plantillas descargables.",
    category: "Automatización & IA",
    level: "Todos los niveles",
    accessType: "hybrid",
    priceUsd: 39,
    durationLabel: "3h 45m",
    color: "#e8703a",
    isPublished: true,
    sortOrder: 0,
    lessons: [
      {
        id: "les-wa-1",
        courseId: "course-whatsapp-ai",
        slug: "arquitectura-asistente-whatsapp",
        moduleTitle: "Módulo 1 · Fundamentos (Gratuito)",
        title: "Cómo funciona un asistente de WhatsApp con IA por dentro",
        summary:
          "El mapa completo: desde que el cliente envía un mensaje hasta que la IA consulta disponibilidad y responde en 2 segundos.",
        durationMinutes: 14,
        isFreePreview: true,
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        contentMd: `### Lo que aprenderás en esta clase

Un bot tradicional por botones frustra a los clientes. Un **Agente con Inteligencia Artificial** entiende audios, texto libre y contexto comercial.

1. **Canal de Entrada**: WhatsApp Cloud API o Evolution API.
2. **Orquestador de Flujo**: Recepción del webhook, control de sesión y memoria de conversación.
3. **Motor de Decisión (LLM)**: Prompt del sistema con reglas del negocio, lista de precios y límites claros.
4. **Herramientas (Tools)**: Consulta de horarios en Google Calendar y registro en base de datos / CRM.`,
        resources: [
          {
            label: "Guía PDF — Arquitectura de Agentes WhatsApp",
            type: "pdf",
            url: "/contact",
          },
        ],
        sortOrder: 0,
      },
      {
        id: "les-wa-2",
        courseId: "course-whatsapp-ai",
        slug: "diseno-prompt-vendedor",
        moduleTitle: "Módulo 1 · Fundamentos (Gratuito)",
        title: "Diseño del Prompt Comercial: que responda como humano y no como robot",
        summary:
          "Estructura exacta de instrucciones, tono de marca, manejo de objeciones y cuándo derivar a un humano.",
        durationMinutes: 18,
        isFreePreview: true,
        contentMd: `### Anatomía de un Prompt de Alta Conversión

El secreto para que el asistente cierre ventas está en definir 4 bloques claros:

- **Rol y Tono**: Conciso, amable, directo y en el español natural de tus clientes.
- **Catálogo y Reglas de Verdad**: Qué precios puede dar y qué cosas nunca debe inventar.
- **Objetivo de la Conversación**: Llevar al usuario a agendar cita o confirmar pedido en máximo 3 mensajes.
- **Protocolo de Escalado**: Cuándo avisarte al teléfono personal para que cierres tú el trato.`,
        resources: [
          {
            label: "Plantilla de Prompt Comercial AGM (.md)",
            type: "template",
            url: "/contact",
          },
        ],
        sortOrder: 1,
      },
      {
        id: "les-wa-3",
        courseId: "course-whatsapp-ai",
        slug: "conexion-n8n-whatsapp-calendar",
        moduleTitle: "Módulo 2 · Implementación Pro (Pago)",
        title: "Conexión en vivo: WhatsApp API + n8n + Google Calendar",
        summary:
          "Configuración paso a paso del webhook, memoria en base de datos y bloqueo automático de horarios en calendario.",
        durationMinutes: 32,
        isFreePreview: false,
        contentMd: `### Implementación completa del flujo de agendamiento

En esta lección exclusiva configuramos el flujo de producción completo importando el blueprint JSON de n8n y conectando las credenciales de WhatsApp y Google Calendar.`,
        resources: [
          {
            label: "Blueprint JSON completo para n8n",
            type: "template",
            url: "/contact",
          },
        ],
        sortOrder: 2,
      },
      {
        id: "les-wa-4",
        courseId: "course-whatsapp-ai",
        slug: "recordatorios-anti-inasistencias",
        moduleTitle: "Módulo 2 · Implementación Pro (Pago)",
        title: "Sistema de recordatorios automáticos 24h y 2h antes de cada cita",
        summary:
          "Cómo programar workers que confirman o reprograman citas automáticamente por WhatsApp.",
        durationMinutes: 26,
        isFreePreview: false,
        contentMd: `### Reduciendo inasistencias a casi cero

Configuración del disparador programado que revisa las citas del día siguiente y envía confirmación interactiva por WhatsApp.`,
        resources: [],
        sortOrder: 3,
      },
    ],
  },
  {
    id: "course-nextjs-supabase",
    slug: "aplicaciones-web-modernas-nextjs-supabase",
    title: "Desarrollo de Plataformas Web & Paneles con Next.js y Supabase",
    subtitle:
      "Aprende a estructurar aplicaciones rápidas, con diseño de estudio, autenticación segura y base de datos PostgreSQL.",
    description:
      "El método práctico para pasar de una idea o planilla de Excel a una aplicación web real en producción con roles de usuario, modo oscuro/claro, principios SOLID y seguridad Row-Level Security.",
    category: "Desarrollo Web Full-Stack",
    level: "Intermedio",
    accessType: "hybrid",
    priceUsd: 49,
    durationLabel: "5h 20m",
    color: "#5ec2cc",
    isPublished: true,
    sortOrder: 1,
    lessons: [
      {
        id: "les-web-1",
        courseId: "course-nextjs-supabase",
        slug: "estructura-limpia-nextjs-app-router",
        moduleTitle: "Módulo 1 · Arquitectura & UI (Gratuito)",
        title: "Estructura de carpetas limpia y separación de capas en Next.js",
        summary:
          "Cómo organizar rutas, componentes UI, consultas y tipos sin crear código espagueti.",
        durationMinutes: 20,
        isFreePreview: true,
        contentMd: `### Arquitectura modular pensada para escalar

Separamos estrictamente las responsabilidades:
- \`app/\`: Únicamente enrutamiento y layouts.
- \`components/ui/\` y \`components/sections/\`: Interfaz reutilizable y expresiva.
- \`lib/queries/\`: Capa de acceso a datos con fallback resiliente.
- \`supabase/migrations/\`: Esquema declarativo y políticas de seguridad.`,
        resources: [
          {
            label: "Checklist de Arquitectura Clean Code & SOLID",
            type: "pdf",
            url: "/contact",
          },
        ],
        sortOrder: 0,
      },
      {
        id: "les-web-2",
        courseId: "course-nextjs-supabase",
        slug: "diseno-ui-alta-conversion",
        moduleTitle: "Módulo 1 · Arquitectura & UI (Gratuito)",
        title: "Sistema de diseño anti-genérico con Tailwind CSS v4",
        summary:
          "Tokens semánticos, jerarquía tipográfica y micro-interacciones que transmiten nivel de agencia.",
        durationMinutes: 22,
        isFreePreview: true,
        contentMd: `### Dirección estética de estudio

Cómo definir variables CSS semánticas (\`--bg\`, \`--surface\`, \`--primary\`, \`--secondary\`) para soportar temas oscuros y claros sin duplicar clases.`,
        resources: [],
        sortOrder: 1,
      },
      {
        id: "les-web-3",
        courseId: "course-nextjs-supabase",
        slug: "autenticacion-roles-rls-supabase",
        moduleTitle: "Módulo 2 · Backend & Seguridad Pro (Pago)",
        title: "Autenticación SSR, Roles de Usuario y Row-Level Security (RLS)",
        summary:
          "Blindaje real en PostgreSQL para paneles administrativos, portales de clientes y sistemas multi-rol.",
        durationMinutes: 38,
        isFreePreview: false,
        contentMd: `### Seguridad real en la frontera de base de datos

El bloqueo en frontend es solo estético; la seguridad real vive en las políticas RLS de PostgreSQL usando \`auth.uid()\` y \`app_metadata\`.`,
        resources: [
          {
            label: "Plantilla SQL de Roles y Políticas RLS",
            type: "template",
            url: "/contact",
          },
        ],
        sortOrder: 2,
      },
    ],
  },
  {
    id: "course-ia-productividad",
    slug: "guia-herramientas-ia-productividad-empresarial",
    title: "Guía Práctica: IA y Digitalización para Dueños de Negocio",
    subtitle:
      "Curso abierto 100% gratuito para entender cómo digitalizar tu operación, ordenar tus finanzas y aprovechar la IA hoy.",
    description:
      "Un recorrido claro y sin tecnicismos pensado para emprendedores, profesionales y equipos que quieren modernizar su presencia online y automatizar tareas repetitivas.",
    category: "Negocios & Digitalización",
    level: "Inicial",
    accessType: "free",
    priceUsd: 0,
    durationLabel: "1h 30m",
    color: "#22c55e",
    isPublished: true,
    sortOrder: 2,
    lessons: [
      {
        id: "les-biz-1",
        courseId: "course-ia-productividad",
        slug: "de-excel-a-sistema-web",
        moduleTitle: "Módulo Único · Acceso Libre",
        title: "Cuándo pasar de hojas de Excel sueltas a un sistema web a medida",
        summary:
          "Señales claras de que tu operación necesita centralizar inventario, clientes, pagos y reportes.",
        durationMinutes: 15,
        isFreePreview: true,
        contentMd: `### De las hojas sueltas al control en tiempo real

Cuando más de 2 personas editan un mismo Excel o manejas tasas multimoneda, los errores manuales cuestan dinero todos los meses. Veamos cómo estructurar el salto digital paso a paso.`,
        resources: [
          {
            label: "Diagnóstico Digital para Negocios (PDF)",
            type: "pdf",
            url: "/contact",
          },
        ],
        sortOrder: 0,
      },
      {
        id: "les-biz-2",
        courseId: "course-ia-productividad",
        slug: "3-automatizaciones-rentables",
        moduleTitle: "Módulo Único · Acceso Libre",
        title: "Las 3 automatizaciones que más rápido recuperan la inversión",
        summary:
          "Atención por WhatsApp 24/7, recordatorios de citas/cobros y actualización automática de precios.",
        durationMinutes: 19,
        isFreePreview: true,
        contentMd: `### Enfocarse en lo que ahorra horas reales

No hace falta automatizar todo el primer día. Empezar por el embudo de atención en WhatsApp y los recordatorios automáticos libera hasta el 60% del tiempo operativo.`,
        resources: [],
        sortOrder: 1,
      },
    ],
  },
];

export function canAccessLesson(
  course: Course,
  lesson: CourseLesson,
  enrollment?: StudentEnrollment | null,
  isAdmin: boolean = false,
): boolean {
  if (isAdmin) return true;
  if (course.accessType === "free") return true;
  if (lesson.isFreePreview) return true;
  if (
    enrollment &&
    enrollment.status === "active" &&
    enrollment.accessLevel === "full"
  ) {
    return true;
  }
  return false;
}

export function groupLessonsByModule(
  lessons: readonly CourseLesson[],
): ReadonlyArray<{
  readonly moduleTitle: string;
  readonly lessons: readonly CourseLesson[];
}> {
  const map = new Map<string, CourseLesson[]>();
  for (const lesson of lessons) {
    const existing = map.get(lesson.moduleTitle);
    if (existing) {
      existing.push(lesson);
    } else {
      map.set(lesson.moduleTitle, [lesson]);
    }
  }
  return Array.from(map.entries()).map(([moduleTitle, grouped]) => ({
    moduleTitle,
    lessons: grouped,
  }));
}
