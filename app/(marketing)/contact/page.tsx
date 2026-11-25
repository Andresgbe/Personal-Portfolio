import {
  ArrowRight,
  Camera,
  Clock,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  type LucideIcon,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { ContactEstimator } from "@/components/sections/contact-estimator";
import { ArrowLink } from "@/components/ui/buttons";
import {
  AGENCY_CONTACT,
  DIRECT_CHANNELS,
  buildWhatsAppUrl,
  type ContactChannelId,
} from "@/lib/contact";

const CHANNEL_ICON_MAP: Record<ContactChannelId, LucideIcon> = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: Camera,
  tiktok: Music2,
};

export default function ContactPage() {
  const instantWhatsAppHref = buildWhatsAppUrl(
    "Hola Andrés 👋, vengo de la web de AGM Software Agency y me gustaría conversar sobre un proyecto.",
  );

  return (
    <PageShell
      eyebrow="Contacto & Cotizaciones"
      title="Hablemos de tu próximo proyecto"
      maxWidth="max-w-5xl"
    >
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Escríbenos directamente por{" "}
        <span className="font-medium text-ink">WhatsApp</span> o llena el
        formulario con tu consulta. Te responderemos con una propuesta clara,{" "}
        <span className="text-secondary">precios accesibles</span> y tiempos
        reales de entrega.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left column (8 cols): Clean Form (like CCC reference) + Collapsible Interactive Estimator */}
        <div className="lg:col-span-8">
          <ContactEstimator />
        </div>

        {/* Right column (4 cols): Instant WhatsApp Banner + Direct Channels */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <div className="space-y-6">
            {/* Banner directo a WhatsApp ("¿Prefieres hablar de una vez?") como en la imagen de referencia */}
            <div className="rounded-2xl border border-primary/35 bg-gradient-to-br from-surface via-surface to-primary/10 p-5 shadow-lg">
              <p className="font-display text-lg text-ink">
                ¿Prefieres hablar de una vez?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Escríbenos directo por WhatsApp sin llenar formularios y
                conversemos sobre lo que necesita tu negocio.
              </p>
              <a
                href={instantWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Abrir WhatsApp ({AGENCY_CONTACT.whatsappDisplay})</span>
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-ink/45 uppercase">
                Canales Directos
              </p>
              <ul className="mt-3.5 flex flex-col gap-3">
                {DIRECT_CHANNELS.map(({ id, label, handle, href, badge }) => {
                  const Icon = CHANNEL_ICON_MAP[id];
                  const isExternal = href.startsWith("http");
                  return (
                    <li key={id}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer" : undefined}
                        className="group flex items-center gap-3.5 rounded-2xl border border-ink/10 bg-surface/80 p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                      >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-bg/70 transition-colors group-hover:border-primary/40">
                          <Icon
                            className="size-[18px] text-secondary transition-colors group-hover:text-primary"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-[11px] tracking-[0.14em] text-ink/45 uppercase">
                              {label}
                            </span>
                            {badge && (
                              <span className="font-mono rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                                {badge}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block truncate text-sm font-medium text-ink transition-colors group-hover:text-primary">
                            {handle}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm text-muted">
            <p className="flex items-center gap-2.5 text-ink/85">
              <MapPin
                className="size-4 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{AGENCY_CONTACT.location}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Globe2
                className="size-4 shrink-0 text-secondary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Trabajamos 100% remoto con clientes en cualquier país.</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock
                className="size-4 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Tiempo de respuesta promedio: &lt; 24 horas.</span>
            </p>
          </div>

          <p className="text-sm text-muted">
            ¿Prefieres revisar nuestros casos antes de escribir?{" "}
            <ArrowLink href="/projects">Explorar proyectos</ArrowLink>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
