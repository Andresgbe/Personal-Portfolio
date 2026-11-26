import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LockOpen,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { CourseCard } from "@/components/ui/course-card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { getPublishedCourses, getStudentEnrollments } from "@/lib/queries/courses";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

const HIGHLIGHTS = [
  {
    title: "Explora gratis sin tarjeta",
    detail:
      "Regístrate en segundos para desbloquear los módulos gratuitos, guías prácticas y plantillas listas para usar.",
    icon: LockOpen,
  },
  {
    title: "Módulos Pro paso a paso",
    detail:
      "Accede a las implementaciones completas de automatización, IA y desarrollo web que aplicamos en proyectos reales.",
    icon: BookOpen,
  },
  {
    title: "Acompañamiento directo",
    detail:
      "Cada curso incluye recursos descargables y soporte directo para que apliques lo aprendido en tu negocio.",
    icon: UserCheck,
  },
] as const;

export default async function AcademiaPage() {
  const [courses, enrollments] = await Promise.all([
    getPublishedCourses(),
    getStudentEnrollments(),
  ]);

  let isLoggedIn = false;
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      isLoggedIn = Boolean(user);
    } catch {
      isLoggedIn = false;
    }
  }

  return (
    <PageShell
      eyebrow="AGM Academy · Formación Práctica"
      title="Academia & Recursos para Estudiantes"
      maxWidth="max-w-6xl"
    >
      <div className="mt-4 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Explora nuestros cursos y guías prácticas sobre{" "}
          <span className="text-ink font-medium">
            desarrollo web, automatización y agentes de IA
          </span>
          . Empieza hoy mismo con los{" "}
          <span className="text-secondary">módulos gratuitos</span> o desbloquea
          las formaciones completas.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {isLoggedIn ? (
            <Link
              href="/estudiantes"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5"
            >
              <GraduationCap className="size-4" aria-hidden="true" />
              <span>Ir a Mi Aula Virtual</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : (
            <>
              <Link
                href="/estudiantes/acceso?mode=register"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <Sparkles className="size-4" aria-hidden="true" />
                <span>Crear cuenta gratis</span>
              </Link>
              <Link
                href="/estudiantes/acceso"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ink/20 bg-surface/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-secondary/45"
              >
                <GraduationCap className="size-4 text-secondary" aria-hidden="true" />
                <span>Iniciar sesión</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Course Catalog Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const enrollment = enrollments.get(course.id);
          return (
            <CourseCard
              key={course.id}
              course={course}
              hrefBase="/academia"
              completedCount={enrollment?.completedLessonIds.length ?? 0}
              isEnrolledFull={
                enrollment?.status === "active" &&
                enrollment.accessLevel === "full"
              }
            />
          );
        })}
      </div>

      {/* How the Hybrid Student Model Works */}
      <section className="mt-20 border-t border-ink/10 pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
              Modalidad Abierta + Pro
            </p>
            <h2 className="font-display mt-2 text-2xl text-ink sm:text-3xl">
              ¿Cómo funciona el acceso a la Academia?
            </h2>
          </div>
          <span className="font-mono inline-flex items-center gap-1.5 text-xs text-primary">
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            <span>Aprende a tu propio ritmo</span>
          </span>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ title, detail, icon: Icon }) => (
            <SpotlightCard key={title} className="p-6">
              <div className="flex size-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {detail}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
