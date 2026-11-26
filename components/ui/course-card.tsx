import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  GraduationCap,
  LockOpen,
  Sparkles,
} from "lucide-react";
import { ACCESS_BADGE_MAP, type Course } from "@/data/courses";

export function CourseCard({
  course,
  hrefBase = "/academia",
  completedCount = 0,
  isEnrolledFull = false,
}: {
  course: Course;
  hrefBase?: string;
  completedCount?: number;
  isEnrolledFull?: boolean;
}) {
  const badge = ACCESS_BADGE_MAP[course.accessType];
  const freeLessonsCount = course.lessons.filter(
    (l) => course.accessType === "free" || l.isFreePreview,
  ).length;
  const totalLessons = course.lessons.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <Link
      href={`${hrefBase}/${course.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-ink/12 bg-surface/80 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:bg-surface hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)]"
    >
      <div>
        {/* Top Row: Access Badge + Level */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`font-mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
              isEnrolledFull
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                : badge.badgeClass
            }`}
          >
            <Sparkles className="size-3" aria-hidden="true" />
            <span>{isEnrolledFull ? "Acceso Completo Activo" : badge.label}</span>
          </span>

          <span className="font-mono text-[11px] tracking-wider text-ink/50 uppercase">
            {course.level}
          </span>
        </div>

        {/* Category + Title */}
        <div className="mt-5">
          <p className="font-mono text-[11px] tracking-[0.14em] text-secondary uppercase">
            {course.category}
          </p>
          <h3 className="font-display mt-1.5 text-xl leading-snug text-ink transition-colors group-hover:text-primary">
            {course.title}
          </h3>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink/70">
            {course.subtitle || course.description}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {/* Progress bar if student has started */}
        {completedCount > 0 && (
          <div>
            <div className="font-mono flex items-center justify-between text-[11px] text-ink/65">
              <span>Tu progreso</span>
              <span className="text-secondary">
                {completedCount}/{totalLessons} clases ({progressPercent}%)
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg/80">
              <div
                className="h-full rounded-full bg-secondary transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Meta strip */}
        <div className="font-mono flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs text-ink/65">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-3.5 text-secondary" aria-hidden="true" />
              <span>{totalLessons} clases</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary" aria-hidden="true" />
              <span>{course.durationLabel}</span>
            </span>
            {freeLessonsCount > 0 && !isEnrolledFull && (
              <span className="inline-flex items-center gap-1 text-emerald-300/90">
                <LockOpen className="size-3.5" aria-hidden="true" />
                <span>{freeLessonsCount} abiertas</span>
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 font-semibold text-primary transition-transform group-hover:translate-x-0.5">
            <GraduationCap className="size-4" aria-hidden="true" />
            <span>Entrar</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
