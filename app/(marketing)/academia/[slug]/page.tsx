import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  LockOpen,
  MessageCircle,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { BackLink } from "@/components/ui/buttons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import {
  ACCESS_BADGE_MAP,
  canAccessLesson,
  groupLessonsByModule,
} from "@/data/courses";
import { buildWhatsAppUrl } from "@/lib/contact";
import { getCourseBySlug, getStudentEnrollments } from "@/lib/queries/courses";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

export default async function CourseOverviewPage(
  props: PageProps<"/academia/[slug]">,
) {
  const { slug } = await props.params;
  const [course, enrollments] = await Promise.all([
    getCourseBySlug(slug),
    getStudentEnrollments(),
  ]);

  if (!course) notFound();

  let isLoggedIn = false;
  let isAdmin = false;
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      isLoggedIn = Boolean(user);
      isAdmin =
        user?.app_metadata?.role === "admin" ||
        (Boolean(user) && user?.user_metadata?.account_type !== "student");
    } catch {
      isLoggedIn = false;
    }
  }

  const enrollment = enrollments.get(course.id);
  const hasFullAccess =
    isAdmin ||
    course.accessType === "free" ||
    (enrollment?.status === "active" && enrollment.accessLevel === "full");

  const modules = groupLessonsByModule(course.lessons);
  const firstLesson = course.lessons[0];
  const badge = ACCESS_BADGE_MAP[course.accessType];

  const unlockWhatsAppUrl = buildWhatsAppUrl(
    `Hola Andrés 👋, quiero inscribirme y desbloquear el acceso completo al curso *${course.title}*${
      course.priceUsd > 0 ? ` ($${course.priceUsd} USD)` : ""
    }.`,
  );

  return (
    <PageShell maxWidth="max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <BackLink href="/academia">Volver a la Academia</BackLink>
        <Link
          href="/estudiantes"
          className="font-mono inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-surface/70 px-3.5 py-1.5 text-xs text-ink/80 transition-colors hover:border-secondary/45 hover:text-ink"
        >
          <GraduationCap className="size-3.5 text-secondary" />
          <span>Ir a Mi Aula Virtual</span>
        </Link>
      </div>

      {/* Course Header Hero Card */}
      <SpotlightCard className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`font-mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${badge.badgeClass}`}
          >
            <Sparkles className="size-3" />
            <span>{badge.label}</span>
          </span>
          <span className="font-mono rounded-full border border-ink/12 bg-bg/60 px-3 py-1 text-xs text-ink/70">
            {course.category}
          </span>
          <span className="font-mono rounded-full border border-ink/12 bg-bg/60 px-3 py-1 text-xs text-ink/70">
            Nivel: {course.level}
          </span>
        </div>

        <h1 className="font-display mt-5 text-3xl leading-tight text-ink sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/75 sm:text-lg">
          {course.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-ink/10 py-4 text-xs text-muted">
          <span className="font-mono inline-flex items-center gap-2">
            <BookOpen className="size-4 text-secondary" />
            <span>{course.lessons.length} clases en total</span>
          </span>
          <span className="font-mono inline-flex items-center gap-2">
            <Clock className="size-4 text-primary" />
            <span>Duración total: {course.durationLabel}</span>
          </span>
          <span className="font-mono inline-flex items-center gap-2">
            <LockOpen className="size-4 text-emerald-400" />
            <span>
              {
                course.lessons.filter(
                  (l) => course.accessType === "free" || l.isFreePreview,
                ).length
              }{" "}
              clases de acceso gratuito
            </span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {firstLesson && (
              <Link
                href={`/estudiantes/cursos/${course.slug}?lesson=${firstLesson.slug}`}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <PlayCircle className="size-4" />
                <span>
                  {hasFullAccess
                    ? "Entrar al aula y ver clases"
                    : "Empezar módulos gratuitos"}
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}

            {!hasFullAccess && course.priceUsd > 0 && (
              <a
                href={unlockWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-5 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-secondary"
              >
                <MessageCircle className="size-4 text-secondary" />
                <span>
                  Desbloquear Curso Completo (${course.priceUsd} USD)
                </span>
              </a>
            )}
          </div>

          {!isLoggedIn && (
            <Link
              href={`/estudiantes/acceso?next=/estudiantes/cursos/${course.slug}`}
              className="font-mono text-xs text-secondary underline-offset-4 hover:underline"
            >
              ¿Ya tienes cuenta? Inicia sesión para guardar tu progreso →
            </Link>
          )}
        </div>
      </SpotlightCard>

      {/* Syllabus / Modules Breakdown */}
      <div className="mt-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-secondary uppercase">
              Contenido del Curso
            </p>
            <h2 className="font-display mt-1 text-2xl text-ink">
              Temario por módulos
            </h2>
          </div>
          <p className="text-xs text-muted">
            Haz clic en cualquier clase abierta para reproducirla en el aula.
          </p>
        </div>

        <div className="space-y-5">
          {modules.map((mod, modIndex) => (
            <div
              key={mod.moduleTitle}
              className="overflow-hidden rounded-2xl border border-ink/12 bg-surface/70"
            >
              <div className="flex items-center justify-between border-b border-ink/10 bg-bg/60 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono flex size-7 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10 text-xs font-bold text-secondary">
                    0{modIndex + 1}
                  </span>
                  <h3 className="font-display text-lg text-ink">
                    {mod.moduleTitle}
                  </h3>
                </div>
                <span className="font-mono text-xs text-ink/50">
                  {mod.lessons.length}{" "}
                  {mod.lessons.length === 1 ? "clase" : "clases"}
                </span>
              </div>

              <ul className="divide-y divide-ink/8">
                {mod.lessons.map((lesson) => {
                  const unlocked = canAccessLesson(
                    course,
                    lesson,
                    enrollment,
                    isAdmin,
                  );
                  const isCompleted =
                    enrollment?.completedLessonIds.includes(lesson.id) ?? false;

                  return (
                    <li key={lesson.id}>
                      <Link
                        href={`/estudiantes/cursos/${course.slug}?lesson=${lesson.slug}`}
                        className="group flex flex-col justify-between gap-3 px-6 py-4 transition-colors hover:bg-surface sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border ${
                              isCompleted
                                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                                : unlocked
                                  ? "border-secondary/35 bg-secondary/10 text-secondary"
                                  : "border-ink/15 bg-bg/60 text-ink/45"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="size-4" />
                            ) : unlocked ? (
                              <PlayCircle className="size-4" />
                            ) : (
                              <Lock className="size-4" />
                            )}
                          </span>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-medium text-ink transition-colors group-hover:text-primary">
                                {lesson.title}
                              </p>
                              {lesson.isFreePreview && !hasFullAccess && (
                                <span className="font-mono rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] text-emerald-300">
                                  Gratis
                                </span>
                              )}
                              {!unlocked && (
                                <span className="font-mono rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                                  Módulo Pro
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink/60">
                              {lesson.summary}
                            </p>
                          </div>
                        </div>

                        <div className="font-mono flex shrink-0 items-center gap-3 pl-12 text-xs text-ink/55 sm:pl-0">
                          <span>{lesson.durationMinutes} min</span>
                          <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
                            {unlocked ? "Ver clase →" : "Desbloquear →"}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
