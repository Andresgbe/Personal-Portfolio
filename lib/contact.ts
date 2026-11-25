export type ContactChannelId = "whatsapp" | "email" | "instagram" | "tiktok";

export interface ContactChannel {
  readonly id: ContactChannelId;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
  readonly badge?: string;
}

export interface DirectMessageFormInput {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly serviceOfInterest: string;
  readonly message: string;
}

export interface AdvancedEstimatorInput {
  readonly solutionLabel: string;
  readonly solutionTimeline: string;
  readonly urgency: string;
  readonly name: string;
  readonly details: string;
}

export const AGENCY_CONTACT = {
  whatsappPhoneRaw: "584145260132",
  whatsappDisplay: "+58 414-5260132",
  email: "andresgilbe2021@gmail.com",
  instagramHandle: "@andruu.gil",
  instagramUrl: "https://instagram.com/andruu.gil",
  tiktokHandle: "@andruu.gil",
  tiktokUrl: "https://tiktok.com/@andruu.gil",
  location: "Caracas, Venezuela · Operación Global",
  responseSla: "Respuesta < 24h",
} as const;

export const SERVICE_INTEREST_OPTIONS = [
  "Página Web o Landing Page",
  "Plataforma Web / Sistema a Medida",
  "Panel Administrativo (Dashboard / ERP)",
  "Automatización & Bot de WhatsApp con IA",
  "Modernización o Rediseño de Sistema",
  "Otro / Asesoría General",
] as const;

export const URGENCY_OPTIONS = [
  "Lo antes posible (Este mes)",
  "En las próximas 2 a 4 semanas",
  "Explorando opciones y presupuesto",
] as const;

export type UrgencyOption = (typeof URGENCY_OPTIONS)[number];

export const TRUST_SIGNALS = [
  "Precios accesibles",
  "Pagos en cómodas cuotas",
  "Trato directo con nosotros",
] as const;

export function buildWhatsAppUrl(
  message: string,
  phone: string = AGENCY_CONTACT.whatsappPhoneRaw,
): string {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedText}`;
}

export function formatDirectFormToWhatsApp(
  input: DirectMessageFormInput,
): string {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanPhone = input.phone.trim();
  const cleanService = input.serviceOfInterest.trim();
  const cleanMessage = input.message.trim();

  const lines: string[] = [
    `Hola Andrés y equipo de AGM Software Agency 👋${
      cleanName ? `, soy *${cleanName}*` : ""
    }.`,
  ];

  if (cleanService) {
    lines.push(`• *Servicio de interés:* ${cleanService}`);
  }
  if (cleanMessage) {
    lines.push(`• *Mensaje:* ${cleanMessage}`);
  }
  if (cleanEmail) {
    lines.push(`• *Correo:* ${cleanEmail}`);
  }
  if (cleanPhone) {
    lines.push(`• *Teléfono / WhatsApp:* ${cleanPhone}`);
  }

  if (!cleanService && !cleanMessage) {
    lines.push("Me gustaría conversar sobre un proyecto con ustedes.");
  }

  return lines.join("\n");
}

export function buildDirectFormMailtoUrl(
  input: DirectMessageFormInput,
  recipientEmail: string = AGENCY_CONTACT.email,
): string {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanPhone = input.phone.trim();
  const cleanService = input.serviceOfInterest.trim();
  const cleanMessage = input.message.trim();

  const subject = cleanService
    ? `Consulta: ${cleanService}${cleanName ? ` — ${cleanName}` : ""}`
    : `Consulta de proyecto${cleanName ? ` — ${cleanName}` : ""} | AGM Software Agency`;

  const bodyLines: string[] = [
    "Hola Andrés y equipo de AGM Software Agency,",
    "",
    cleanMessage || "Me gustaría recibir información y cotizar un proyecto.",
    "",
    "---",
    `Nombre completo: ${cleanName || "Por confirmar"}`,
    `Servicio de interés: ${cleanService || "General"}`,
    `Correo electrónico: ${cleanEmail || "Por confirmar"}`,
    `Teléfono / WhatsApp: ${cleanPhone || "Por confirmar"}`,
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  const queryString = params.toString().replace(/\+/g, "%20");
  return `mailto:${recipientEmail}?${queryString}`;
}

export function formatAdvancedEstimatorToWhatsApp(
  input: AdvancedEstimatorInput,
): string {
  const cleanName = input.name.trim();
  const cleanDetails = input.details.trim();

  const lines: string[] = [
    `Hola equipo de AGM Software Agency 👋${
      cleanName ? `, soy *${cleanName}*` : ""
    }.`,
    `Me interesa cotizar un proyecto de *${input.solutionLabel}* (Tiempo estimado: ${input.solutionTimeline}).`,
    `• *Prioridad:* ${input.urgency}`,
  ];

  if (cleanDetails) {
    lines.push(`• *Requerimiento clave:* ${cleanDetails}`);
  }

  return lines.join("\n");
}

export const DIRECT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp Directo",
    handle: AGENCY_CONTACT.whatsappDisplay,
    href: buildWhatsAppUrl(
      "Hola Andrés 👋, vengo de la web de AGM Software Agency y quiero conversar sobre un proyecto.",
    ),
    badge: "Más rápido",
  },
  {
    id: "email",
    label: "Correo Electrónico",
    handle: AGENCY_CONTACT.email,
    href: `mailto:${AGENCY_CONTACT.email}`,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: AGENCY_CONTACT.instagramHandle,
    href: AGENCY_CONTACT.instagramUrl,
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: AGENCY_CONTACT.tiktokHandle,
    href: AGENCY_CONTACT.tiktokUrl,
  },
] as const;
