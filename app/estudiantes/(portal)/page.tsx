import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LockOpen,
  MessageCircle,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { CourseCard } from "@/components/ui/course-card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { buildWhatsAppUrl } from "@/lib/contact";
import { getPublishedCourses, getStudentEnrollments } from "@/lib/queries/courses";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

export default async function StudentDashboardPage() {
  const [courses, enrollments] = await Promise.all([
    getPublishedCourses(),
    getStudentEnrollments(),
  ]);

  let studentName: string | null = null;
  let isLoggedIn = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        isLoggedIn = true;
        const metaName =
          typeof user.user_metadata?.full_name === "string"
            ? user.user_metadata.full_name.trim()
            : "";
        studentName = metaName || user.email?.split("@")[0] || "Estudiante";
      }
    } catch {
      isLoggedIn = false;
    }
  }

  const totalCompletedLessons = Array.from(enrollments.values()).reduce(
    (acc, item) => acc + item.completedLessonIds.length,
    0,
  );

  const totalFreeLessons = courses.reduce(
    (acc, c) =>
      acc +
      c.lessons.filter((l) => c.accessType === "free" || l.isFreePreview)
        .length,
    0,
  );

  const supportWhatsAppUrl = buildWhatsAppUrl(
    "Hola Andrés 👋, estoy en el Aula Virtual de AGM Academy y quiero consultar cómo desbloquear los módulos Pro.",
  );

  return (
    <div className="space-y-12">
      {/* Welcome Banner */}
      <SpotlightCard className="p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
              {isLoggedIn
                ? "Panel del Estudiante · Sesión Activa"
                : "Modo Exploración · Acceso Abierto"}
            </p>
            <h1 className="font-display mt-2 text-3xl text-ink sm:text-4xl">
              {isLoggedIn
                ? `Hola, ${studentName} 👋`
                : "Bienvenido al Aula Virtual de AGM"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {isLoggedIn
                ? "Aquí tienes todos los cursos disponibles. Puedes avanzar a tu ritmo en los módulos abiertos, marcar tus clases completadas y desbloquear los módulos Pro cuando quieras."
                : "Estás explorando el aula como invitado. Puedes ver las clases gratuitas de inmediato o crear tu cuenta gratis para guardar tu progreso y descargar recursos."}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {!isLoggedIn ? (
              <Link
                href="/estudiantes/acceso?mode=register"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <UserPlus className="size-4" />
                <span>Crear mi cuenta gratis</span>
              </Link>
            ) : (
              <a
                href={supportWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-secondary/40 bg-secondary/12 px-5 py-2.5 text-xs font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-secondary sm:text-sm"
              >
                <MessageCircle className="size-4 text-secondary" />
                <span>Desbloquear módulos Pro por WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-7 grid grid-cols-1 gap-3 border-t border-ink/10 pt-6 sm:grid-cols-3">
          <div className="flex items-center gap-3.5 rounded-xl border border-ink/10 bg-bg/60 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
              <BookOpen className="size-5" />
            </span>
            <div>
              <p className="font-display text-xl text-ink">{courses.length}</p>
              <p className="text-xs text-muted">Formaciones disponibles</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-ink/10 bg-bg/60 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <LockOpen className="size-5" />
            </span>
            <div>
              <p className="font-display text-xl text-ink">{totalFreeLessons}</p>
              <p className="text-xs text-muted">Clases gratuitas desbloqueadas</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-ink/10 bg-bg/60 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <CheckCircle2 className="size-5" />
            </span>
            <div>
              <p className="font-display text-xl text-ink">
                {totalCompletedLessons}
              </p>
              <p className="text-xs text-muted">Clases completadas por ti</p>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Courses List inside Student Portal */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
              Catálogo de Formación
            </p>
            <h2 className="font-display mt-1 text-2xl text-ink sm:text-3xl">
              Cursos y Módulos Disponibles
            </h2>
          </div>
          <span className="font-mono inline-flex items-center gap-1.5 text-xs text-ink/60">
            <Sparkles className="size-3.5 text-primary" />
            <span>Selecciona un curso para abrir el reproductor de clases</span>
          </span>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const enrollment = enrollments.get(course.id);
            return (
              <CourseCard
                key={course.id}
                course={course}
                hrefBase="/estudiantes/cursos"
                completedCount={enrollment?.completedLessonIds.length ?? 0}
                isEnrolledFull={
                  enrollment?.status === "active" &&
                  enrollment.accessLevel === "full"
                }
              />
            );
          })}
        </div>
      </section>

      {/* Bottom CTA for unlocking Pro modules or custom training */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/30 bg-surface/80 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/35 bg-primary/15 text-primary">
            <GraduationCap className="size-6" />
          </span>
          <div>
            <h3 className="font-display text-xl text-ink">
              ¿Quieres desbloquear un curso Pro o capacitar a tu equipo?
            </h3>
            <p className="mt-1 max-w-xl text-sm text-muted">
              Aceptamos Pago Móvil, Zelle, Binance y transferencia. En cuanto
              confirmamos tu inscripción por WhatsApp, te activamos el acceso
              completo en tu cuenta.
            </p>
          </div>
        </div>

        <a
          href={supportWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5 sm:text-sm"
        >
          <MessageCircle className="size-4" />
          <span>Solicitar acceso Pro</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
