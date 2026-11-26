import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Lock,
  LockOpen,
  MessageCircle,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { toggleLessonProgress } from "@/app/estudiantes/actions";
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

export default async function StudentCoursePlayerPage(
  props: PageProps<"/estudiantes/cursos/[slug]">,
) {
  const { slug } = await props.params;
  const searchParams = await props.searchParams;
  const requestedLessonSlug =
    typeof searchParams.lesson === "string" ? searchParams.lesson : undefined;

  const [course, enrollments] = await Promise.all([
    getCourseBySlug(slug),
    getStudentEnrollments(),
  ]);

  if (!course || course.lessons.length === 0) notFound();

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
  const completedIds = enrollment?.completedLessonIds ?? [];
  const hasFullAccess =
    isAdmin ||
    course.accessType === "free" ||
    (enrollment?.status === "active" && enrollment.accessLevel === "full");

  const activeLesson =
    course.lessons.find((l) => l.slug === requestedLessonSlug) ??
    course.lessons[0];

  const activeIndex = course.lessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = activeIndex > 0 ? course.lessons[activeIndex - 1] : null;
  const nextLesson =
    activeIndex < course.lessons.length - 1
      ? course.lessons[activeIndex + 1]
      : null;

  const isUnlocked = canAccessLesson(course, activeLesson, enrollment, isAdmin);
  const isCompleted = completedIds.includes(activeLesson.id);
  const modules = groupLessonsByModule(course.lessons);
  const badge = ACCESS_BADGE_MAP[course.accessType];

  const unlockWhatsAppUrl = buildWhatsAppUrl(
    `Hola Andrés 👋, estoy viendo el curso *${course.title}* en el Aula Virtual y quiero desbloquear el acceso completo a los módulos Pro${
      course.priceUsd > 0 ? ` ($${course.priceUsd} USD)` : ""
    }.`,
  );

  const toggleAction = toggleLessonProgress.bind(
    null,
    course.id,
    course.slug,
    activeLesson.id,
  );

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Course Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
        <div>
          <Link
            href="/estudiantes"
            className="font-mono inline-flex items-center gap-1.5 text-xs text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            <span>Volver a Mis Cursos</span>
          </Link>
          <h1 className="font-display mt-2 text-2xl text-ink sm:text-3xl">
            {course.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`font-mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              hasFullAccess
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                : badge.badgeClass
            }`}
          >
            <Sparkles className="size-3" />
            <span>
              {hasFullAccess ? "Acceso Completo Activo" : badge.label}
            </span>
          </span>

          {!hasFullAccess && course.priceUsd > 0 && (
            <a
              href={unlockWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-bg shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-3.5" />
              <span>Desbloquear Pro (${course.priceUsd})</span>
            </a>
          )}
        </div>
      </div>

      {/* 12-Col Studio Layout: 8 Cols Lesson Content + 4 Cols Syllabus */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left 8 Cols: Video / Lock Gate + Notes + Resources */}
        <div className="space-y-6 lg:col-span-8">
          {isUnlocked ? (
            <>
              {/* Video / Visual Player Stage */}
              <div className="overflow-hidden rounded-2xl border border-ink/15 bg-surface shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)]">
                {activeLesson.videoUrl ? (
                  <div className="relative aspect-video w-full bg-black">
                    <iframe
                      src={activeLesson.videoUrl}
                      title={activeLesson.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="hero-sky bg-tech-grid relative flex aspect-[16/8] flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono rounded-full border border-secondary/35 bg-surface/85 px-3 py-1 text-xs text-secondary backdrop-blur-md">
                        {activeLesson.moduleTitle}
                      </span>
                      <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-surface/85 px-3 py-1 text-xs text-ink/75">
                        <Clock className="size-3.5 text-primary" />
                        <span>{activeLesson.durationMinutes} min de lectura y práctica</span>
                      </span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="font-mono text-xs tracking-wider text-secondary uppercase">
                        Lección 0{activeIndex + 1} de 0{course.lessons.length}
                      </p>
                      <h2 className="font-display mt-2 text-2xl text-ink sm:text-3xl">
                        {activeLesson.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm text-ink/75">
                        {activeLesson.summary}
                      </p>
                    </div>
                  </div>
                )}

                {/* Lesson Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 bg-surface/95 px-6 py-4">
                  <div>
                    <p className="font-mono text-[11px] text-secondary uppercase">
                      {activeLesson.moduleTitle}
                    </p>
                    <h2 className="font-display text-lg text-ink">
                      {activeLesson.title}
                    </h2>
                  </div>

                  {isLoggedIn ? (
                    <form action={toggleAction}>
                      <button
                        type="submit"
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                          isCompleted
                            ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-300"
                            : "border-ink/20 bg-bg/70 text-ink hover:border-secondary/50"
                        }`}
                      >
                        <CheckCircle2 className="size-4" />
                        <span>
                          {isCompleted
                            ? "Clase completada ✓"
                            : "Marcar como completada"}
                        </span>
                      </button>
                    </form>
                  ) : (
                    <Link
                      href={`/estudiantes/acceso?next=/estudiantes/cursos/${course.slug}?lesson=${activeLesson.slug}`}
                      className="font-mono inline-flex items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/10 px-3.5 py-1.5 text-xs text-secondary transition-colors hover:bg-secondary/20"
                    >
                      <LockOpen className="size-3.5" />
                      <span>Inicia sesión para guardar tu avance</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Lesson Written Guide & Notes */}
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex items-center gap-2 border-b border-ink/10 pb-4">
                  <FileText className="size-4 text-secondary" />
                  <h3 className="font-display text-lg text-ink">
                    Guía y Notas de la Clase
                  </h3>
                </div>

                <div className="mt-4 space-y-3 whitespace-pre-line text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                  {activeLesson.contentMd || activeLesson.summary}
                </div>

                {/* Downloadable Resources */}
                {activeLesson.resources.length > 0 && (
                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="font-mono text-xs tracking-[0.14em] text-secondary uppercase">
                      Recursos y Plantillas de esta Clase
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {activeLesson.resources.map((res) => (
                        <a
                          key={res.label}
                          href={res.url}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-ink/12 bg-bg/70 p-3.5 text-xs font-medium text-ink transition-all hover:border-primary/45 hover:bg-bg"
                        >
                          <span className="flex items-center gap-2.5">
                            <Download className="size-4 shrink-0 text-primary" />
                            <span>{res.label}</span>
                          </span>
                          <ArrowRight className="size-3.5 text-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </>
          ) : (
            /* LOCKED PRO LESSON GATE */
            <SpotlightCard className="p-7 sm:p-10">
              <div className="flex flex-col items-start gap-5">
                <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary">
                  <Lock className="size-7" />
                </span>

                <div>
                  <span className="font-mono rounded-full border border-primary/35 bg-primary/12 px-3 py-1 text-xs font-medium text-primary">
                    {activeLesson.moduleTitle} · Contenido Exclusivo Pro
                  </span>
                  <h2 className="font-display mt-3 text-2xl text-ink sm:text-3xl">
                    {activeLesson.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {activeLesson.summary}
                  </p>
                </div>

                <div className="w-full rounded-2xl border border-ink/12 bg-bg/75 p-5">
                  <p className="font-display text-base text-ink">
                    ¿Cómo desbloquear esta clase y todo el módulo Pro?
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-ink/75 sm:text-sm">
                    <li className="flex items-center gap-2">
                      <span className="font-bold text-secondary">✓</span>
                      <span>
                        Acceso vitalicio a todas las clases, plantillas y
                        blueprints descargables del curso.
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-bold text-secondary">✓</span>
                      <span>
                        Pago único accesible ($
                        {course.priceUsd > 0 ? course.priceUsd : 39} USD) vía
                        Pago Móvil, Zelle, Binance o transferencia.
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-bold text-secondary">✓</span>
                      <span>
                        Activación inmediata en tu cuenta de estudiante tras
                        confirmar por WhatsApp.
                      </span>
                    </li>
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={unlockWhatsAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-transform hover:-translate-y-0.5 sm:text-sm"
                    >
                      <MessageCircle className="size-4" />
                      <span>
                        Solicitar desbloqueo por WhatsApp ($
                        {course.priceUsd > 0 ? course.priceUsd : 39} USD)
                      </span>
                    </a>

                    {!isLoggedIn && (
                      <Link
                        href={`/estudiantes/acceso?next=/estudiantes/cursos/${course.slug}?lesson=${activeLesson.slug}`}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ink/20 bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-secondary/45 sm:text-sm"
                      >
                        <span>Ya pagué · Iniciar sesión</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          )}

          {/* Prev / Next Lesson Navigation */}
          <div className="flex items-center justify-between gap-4 pt-2">
            {prevLesson ? (
              <Link
                href={`/estudiantes/cursos/${course.slug}?lesson=${prevLesson.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 bg-surface/70 px-4 py-2 text-xs font-medium text-ink/80 transition-colors hover:border-secondary/45 hover:text-ink"
              >
                <ArrowLeft className="size-3.5" />
                <span className="max-w-[180px] truncate">{prevLesson.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextLesson && (
              <Link
                href={`/estudiantes/cursos/${course.slug}?lesson=${nextLesson.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-primary/35 bg-primary/12 px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-primary hover:text-bg"
              >
                <span className="max-w-[200px] truncate">
                  Siguiente: {nextLesson.title}
                </span>
                <ArrowRight className="size-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Right 4 Cols: Sticky Course Syllabus */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-ink/12 bg-surface/85 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-ink/10 bg-bg/70 px-5 py-4">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-secondary" />
                <h3 className="font-display text-base text-ink">
                  Temario del Curso
                </h3>
              </div>
              <span className="font-mono text-xs text-ink/55">
                {completedIds.length}/{course.lessons.length}
              </span>
            </div>

            <div className="divide-y divide-ink/10">
              {modules.map((mod) => (
                <div key={mod.moduleTitle}>
                  <div className="bg-bg/45 px-5 py-2.5">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-secondary uppercase">
                      {mod.moduleTitle}
                    </p>
                  </div>

                  <ul className="divide-y divide-ink/6">
                    {mod.lessons.map((lesson) => {
                      const isCurrent = lesson.id === activeLesson.id;
                      const unlocked = canAccessLesson(
                        course,
                        lesson,
                        enrollment,
                        isAdmin,
                      );
                      const done = completedIds.includes(lesson.id);

                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/estudiantes/cursos/${course.slug}?lesson=${lesson.slug}`}
                            className={`flex items-start gap-3 px-5 py-3.5 text-left transition-colors ${
                              isCurrent
                                ? "bg-primary/15 text-ink"
                                : "hover:bg-surface text-ink/75"
                            }`}
                          >
                            <span className="mt-0.5 shrink-0">
                              {done ? (
                                <CheckCircle2 className="size-4 text-emerald-400" />
                              ) : unlocked ? (
                                <PlayCircle
                                  className={`size-4 ${
                                    isCurrent ? "text-primary" : "text-secondary"
                                  }`}
                                />
                              ) : (
                                <Lock className="size-4 text-ink/40" />
                              )}
                            </span>

                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-xs leading-snug ${
                                  isCurrent
                                    ? "font-semibold text-ink"
                                    : "font-medium"
                                }`}
                              >
                                {lesson.title}
                              </p>
                              <div className="font-mono mt-1 flex items-center gap-2 text-[10px] text-ink/50">
                                <span>{lesson.durationMinutes} min</span>
                                {lesson.isFreePreview && !hasFullAccess && (
                                  <span className="text-emerald-300">
                                    · Gratis
                                  </span>
                                )}
                                {!unlocked && (
                                  <span className="text-primary">· Pro</span>
                                )}
                              </div>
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
        </aside>
      </div>
    </div>
  );
}
