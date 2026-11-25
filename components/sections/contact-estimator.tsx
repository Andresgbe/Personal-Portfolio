"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Copy,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import {
  AGENCY_CONTACT,
  SERVICE_INTEREST_OPTIONS,
  TRUST_SIGNALS,
  URGENCY_OPTIONS,
  buildDirectFormMailtoUrl,
  buildWhatsAppUrl,
  formatAdvancedEstimatorToWhatsApp,
  formatDirectFormToWhatsApp,
  type UrgencyOption,
} from "@/lib/contact";

type SolutionOption = {
  id: string;
  label: string;
  timeline: string;
  stack: string;
  icon: typeof Rocket;
};

const SOLUTIONS: SolutionOption[] = [
  {
    id: "webapp",
    label: "Plataforma Web / SaaS",
    timeline: "3 – 5 semanas",
    stack: "Next.js 16 + Supabase + Auth",
    icon: Rocket,
  },
  {
    id: "landing",
    label: "Landing Page Alta Conversión",
    timeline: "1 – 2 semanas",
    stack: "Next.js + Framer Motion + SEO",
    icon: Sparkles,
  },
  {
    id: "ai",
    label: "Automatización & Bot IA",
    timeline: "1 – 3 semanas",
    stack: "n8n / Make + IA + WhatsApp API",
    icon: Bot,
  },
  {
    id: "dashboard",
    label: "Dashboard / ERP Interno",
    timeline: "2 – 4 semanas",
    stack: "React + PostgreSQL + Roles",
    icon: LayoutDashboard,
  },
  {
    id: "migration",
    label: "Modernización / Rediseño",
    timeline: "2 – 3 semanas",
    stack: "Next.js App Router + Cloud",
    icon: Wrench,
  },
];

export function ContactEstimator() {
  // 1. Primary clean form state (like the CCC reference form: Name, Email, Phone/WhatsApp, Program/Service, Message)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceOfInterest, setServiceOfInterest] = useState("");
  const [message, setMessage] = useState("");

  // 2. Collapsible interactive estimator state (hidden by default unless client wants to open it)
  const [showAdvancedEstimator, setShowAdvancedEstimator] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<SolutionOption>(
    SOLUTIONS[0],
  );
  const [urgency, setUrgency] = useState<UrgencyOption>(URGENCY_OPTIONS[0]);
  const [estimatorName, setEstimatorName] = useState("");
  const [estimatorDetails, setEstimatorDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const directFormPayload = {
    fullName,
    email,
    phone,
    serviceOfInterest,
    message,
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    formatDirectFormToWhatsApp(directFormPayload),
  );
  const directMailtoUrl = buildDirectFormMailtoUrl(directFormPayload);

  const advancedWhatsAppMessage = formatAdvancedEstimatorToWhatsApp({
    solutionLabel: selectedSolution.label,
    solutionTimeline: selectedSolution.timeline,
    urgency,
    name: estimatorName,
    details: estimatorDetails,
  });
  const advancedWhatsAppUrl = buildWhatsAppUrl(advancedWhatsAppMessage);

  async function handleCopyAdvanced() {
    try {
      await navigator.clipboard.writeText(advancedWhatsAppMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignored if clipboard blocked
    }
  }

  return (
    <div className="space-y-5">
      {/* PRIMARY CLEAN FORM (Inspired by reference image: Name, Email, Phone/WhatsApp, Service dropdown, Message -> Sends to WhatsApp or Email) */}
      <SpotlightCard className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-5">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
              Escríbenos
            </p>
            <h2 className="font-display mt-1 text-2xl text-ink sm:text-3xl">
              Envíanos tu mensaje
            </h2>
            <p className="mt-1 text-sm text-muted">
              Completa el formulario y conversemos directo por WhatsApp o correo.
            </p>
          </div>
          <span className="font-mono rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-xs text-primary">
            {AGENCY_CONTACT.responseSla}
          </span>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(directWhatsAppUrl, "_blank", "noopener,noreferrer");
          }}
        >
          {/* Nombre completo */}
          <div>
            <label
              htmlFor="contact-fullname"
              className="block text-xs font-semibold text-ink/85"
            >
              Nombre completo
            </label>
            <input
              id="contact-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="¿Cómo te llamas o cómo se llama tu empresa?"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-4 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
            />
          </div>

          {/* Correo electrónico + Teléfono / WhatsApp */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-ink/85"
              >
                Correo electrónico
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-4 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-semibold text-ink/85"
              >
                Teléfono / WhatsApp
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+58 000-0000000"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-4 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Servicio de tu interés */}
          <div>
            <label
              htmlFor="contact-service"
              className="block text-xs font-semibold text-ink/85"
            >
              Servicio de tu interés
            </label>
            <select
              id="contact-service"
              value={serviceOfInterest}
              onChange={(e) => setServiceOfInterest(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-4 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="" className="bg-surface text-ink/60">
                Selecciona una opción
              </option>
              {SERVICE_INTEREST_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  className="bg-surface text-ink"
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Mensaje */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-ink/85"
            >
              Mensaje
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Cuéntanos en qué podemos ayudarte..."
              className="mt-1.5 w-full rounded-xl border border-ink/15 bg-bg/70 px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
            />
          </div>

          {/* Botones de envío: Principal a WhatsApp + Secundario por Correo */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>Enviar mensaje a WhatsApp</span>
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={directMailtoUrl}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink/20 bg-surface/60 px-5 py-3 text-sm font-medium text-ink/90 transition-all hover:-translate-y-0.5 hover:border-secondary/40 hover:text-ink"
            >
              <Mail className="size-4 text-secondary" aria-hidden="true" />
              <span>Enviar por correo</span>
            </a>
          </div>
        </form>

        {/* Reductores de fricción */}
        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-4 text-xs text-muted">
          {TRUST_SIGNALS.map((signal) => (
            <li key={signal} className="flex items-center gap-1.5">
              <span className="font-bold text-secondary" aria-hidden="true">
                ✓
              </span>
              <span>{signal}</span>
            </li>
          ))}
        </ul>
      </SpotlightCard>

      {/* OPTIONAL COLLAPSIBLE INTERACTIVE ESTIMATOR (Hidden by default unless client wants to configure project scope) */}
      <div className="rounded-2xl border border-ink/12 bg-surface/50 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setShowAdvancedEstimator((prev) => !prev)}
          aria-expanded={showAdvancedEstimator}
          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface/80"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm text-ink sm:text-base">
                ¿Prefieres usar el cotizador interactivo paso a paso?
              </p>
              <p className="text-xs text-muted">
                Opcional · Calcula tiempo estimado de entrega y arma tu brief técnico
              </p>
            </div>
          </div>

          <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-bg/60 px-3 py-1.5 text-xs text-ink/80">
            <span>{showAdvancedEstimator ? "Ocultar" : "Abrir cotizador"}</span>
            <ChevronDown
              className={`size-3.5 transition-transform duration-200 ${
                showAdvancedEstimator ? "rotate-180 text-primary" : ""
              }`}
              aria-hidden="true"
            />
          </span>
        </button>

        {showAdvancedEstimator && (
          <div className="border-t border-ink/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
                  Cotizador Interactivo
                </p>
                <h3 className="font-display mt-1 text-xl text-ink">
                  Configura el alcance de tu proyecto
                </h3>
              </div>
            </div>

            {/* Step 1: Solution type */}
            <div className="mt-4">
              <label className="font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase">
                1. ¿Qué necesitas construir o automatizar?
              </label>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {SOLUTIONS.map((item) => {
                  const Icon = item.icon;
                  const active = selectedSolution.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSolution(item)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-primary bg-primary/12 text-ink shadow-sm"
                          : "border-ink/12 bg-bg/55 text-ink/70 hover:border-ink/25 hover:text-ink"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 size-4 shrink-0 ${
                          active ? "text-primary" : "text-secondary"
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold">{item.label}</p>
                        <p className="font-mono mt-1 text-[10px] text-ink/50">
                          {item.timeline}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Urgency */}
            <div className="mt-6">
              <label className="font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase">
                2. ¿Para cuándo planeas iniciar?
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {URGENCY_OPTIONS.map((option) => {
                  const active = urgency === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setUrgency(option)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-secondary bg-secondary/15 text-ink"
                          : "border-ink/12 bg-bg/55 text-ink/65 hover:border-ink/25 hover:text-ink"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Name & Brief */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="estimator-client-name"
                  className="font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase"
                >
                  3. Tu nombre o empresa
                </label>
                <input
                  id="estimator-client-name"
                  type="text"
                  value={estimatorName}
                  onChange={(e) => setEstimatorName(e.target.value)}
                  placeholder="Ej. Carlos — Clínica Conecta"
                  className="mt-2 w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="estimator-client-details"
                  className="font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase"
                >
                  4. Idea o requerimiento clave
                </label>
                <input
                  id="estimator-client-details"
                  type="text"
                  value={estimatorDetails}
                  onChange={(e) => setEstimatorDetails(e.target.value)}
                  placeholder="Ej. Reservas online + recordatorios por WhatsApp"
                  className="mt-2 w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Real-time estimation box */}
            <div className="mt-6 rounded-xl border border-ink/12 bg-bg/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-wider text-ink/45 uppercase">
                    Estimación Preliminar
                  </span>
                  <p className="font-display mt-0.5 text-lg text-ink">
                    Entrega estimada:{" "}
                    <span className="text-secondary">
                      {selectedSolution.timeline}
                    </span>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="font-mono text-[10px] tracking-wider text-ink/45 uppercase">
                    Stack Recomendado
                  </span>
                  <p className="font-mono mt-0.5 text-xs text-primary">
                    {selectedSolution.stack}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <button
                  type="button"
                  onClick={handleCopyAdvanced}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-secondary/50"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-secondary" />
                      <span>¡Resumen copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 text-secondary" />
                      <span>Copiar resumen</span>
                    </>
                  )}
                </button>

                <a
                  href={advancedWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleCopyAdvanced}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.5)] transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="size-3.5" />
                  <span>Enviar cotización a WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
