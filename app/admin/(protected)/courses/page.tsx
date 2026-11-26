import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  LockOpen,
  Users,
} from "lucide-react";
import { grantFullCourseAccess } from "@/app/admin/(protected)/courses/actions";
import { ACCESS_BADGE_MAP } from "@/data/courses";
import { getPublishedCourses } from "@/lib/queries/courses";
import { createClient } from "@/lib/supabase/server";

type StudentProfileRow = {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  role: string;
  status: string;
  created_at: string;
};

type EnrollmentAdminRow = {
  user_id: string;
  course_id: string;
  access_level: "free" | "full";
  status: string;
  completed_lesson_ids: string[] | null;
};

export default async function AdminCoursesAndStudentsPage() {
  const courses = await getPublishedCourses();
  const supabase = await createClient();

  const [{ data: studentRows }, { data: enrollmentRows }] = await Promise.all([
    supabase
      .from("student_profiles")
      .select("id, email, full_name, phone, role, status, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("course_enrollments")
      .select("user_id, course_id, access_level, status, completed_lesson_ids"),
  ]);

  const students = (studentRows as StudentProfileRow[] | null) ?? [];
  const enrollments = (enrollmentRows as EnrollmentAdminRow[] | null) ?? [];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">
            Academia &amp; Estudiantes
          </h1>
          <p className="mt-1 text-sm text-ink/60">
            Gestiona los cursos activos y habilita o revoca el acceso a los
            módulos Pro para cada estudiante registrado.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/academia"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ink/5 px-4 py-2 text-xs font-medium text-ink/80 hover:border-ink/30 hover:text-ink"
          >
            <span>Ver Catálogo Público</span>
            <ExternalLink className="size-3.5" />
          </Link>
          <Link
            href="/estudiantes"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-bg"
          >
            <GraduationCap className="size-3.5" />
            <span>Abrir Aula Virtual</span>
          </Link>
        </div>
      </div>

      {/* Courses Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="size-4 text-secondary" />
          <h2 className="font-display text-xl text-ink">
            Cursos Activos ({courses.length})
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {courses.map((course) => {
            const badge = ACCESS_BADGE_MAP[course.accessType];
            const freeCount = course.lessons.filter(
              (l) => course.accessType === "free" || l.isFreePreview,
            ).length;

            return (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-ink/12 bg-ink/[0.03] p-5"
              >
                <div>
                  <span
                    className={`font-mono inline-block rounded-full border px-2.5 py-0.5 text-[10px] ${badge.badgeClass}`}
                  >
                    {badge.label}
                  </span>
                  <h3 className="font-display mt-3 text-lg text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink/60">{course.category}</p>
                </div>

                <div className="font-mono mt-4 flex items-center justify-between border-t border-ink/10 pt-3 text-xs text-ink/65">
                  <span>
                    {course.lessons.length} clases ({freeCount} gratis)
                  </span>
                  <span className="text-primary">
                    {course.priceUsd > 0 ? `$${course.priceUsd} USD` : "Gratis"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Students & Access Control Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            <h2 className="font-display text-xl text-ink">
              Estudiantes Registrados ({students.length})
            </h2>
          </div>
          <span className="font-mono text-xs text-ink/50">
            Activa &ldquo;Acceso Pro Completo&rdquo; cuando el alumno confirme su pago
          </span>
        </div>

        {students.length === 0 ? (
          <div className="rounded-2xl border border-ink/10 bg-ink/[0.02] p-8 text-center">
            <p className="text-sm text-ink/70">
              Aún no hay estudiantes registrados en la tabla{" "}
              <code className="font-mono text-secondary">student_profiles</code>.
            </p>
            <p className="mt-1 text-xs text-ink/50">
              Asegúrate de haber ejecutado la migración{" "}
              <code className="font-mono">
                supabase/migrations/0002_academy_students.sql
              </code>{" "}
              en el SQL Editor de Supabase.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {students.map((student) => {
              const studentEnrollments = enrollments.filter(
                (e) => e.user_id === student.id,
              );

              return (
                <div
                  key={student.id}
                  className="rounded-2xl border border-ink/12 bg-ink/[0.03] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-4">
                    <div>
                      <p className="font-display text-base text-ink">
                        {student.full_name || "Estudiante sin nombre"}
                      </p>
                      <p className="font-mono text-xs text-ink/60">
                        {student.email}
                        {student.phone ? ` · ${student.phone}` : ""}
                      </p>
                    </div>
                    <span className="font-mono rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
                      {student.role === "admin" ? "Admin" : "Estudiante Activo"}
                    </span>
                  </div>

                  {/* Per-course access toggle */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {courses.map((course) => {
                      const enrollment = studentEnrollments.find(
                        (e) => e.course_id === course.id,
                      );
                      const isFull =
                        course.accessType === "free" ||
                        enrollment?.access_level === "full";
                      const completedCount =
                        enrollment?.completed_lesson_ids?.length ?? 0;

                      return (
                        <div
                          key={course.id}
                          className="flex flex-col justify-between rounded-xl border border-ink/10 bg-black/25 p-3.5"
                        >
                          <div>
                            <p className="text-xs font-semibold text-ink">
                              {course.title}
                            </p>
                            <p className="font-mono mt-1 text-[11px] text-ink/55">
                              Progreso: {completedCount}/{course.lessons.length}{" "}
                              clases
                            </p>
                          </div>

                          <div className="mt-3 pt-2">
                            {course.accessType === "free" ? (
                              <span className="font-mono inline-flex items-center gap-1 text-[11px] text-emerald-300">
                                <LockOpen className="size-3.5" />
                                <span>Curso 100% Abierto</span>
                              </span>
                            ) : (
                              <form action={grantFullCourseAccess}>
                                <input
                                  type="hidden"
                                  name="userId"
                                  value={student.id}
                                />
                                <input
                                  type="hidden"
                                  name="courseId"
                                  value={course.id}
                                />
                                <input
                                  type="hidden"
                                  name="accessLevel"
                                  value={isFull ? "free" : "full"}
                                />
                                <button
                                  type="submit"
                                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                                    isFull
                                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                                      : "border-primary/40 bg-primary/15 text-primary hover:bg-primary hover:text-bg"
                                  }`}
                                >
                                  <CheckCircle2 className="size-3.5" />
                                  <span>
                                    {isFull
                                      ? "Acceso Pro Activo (Click para pasar a Gratis)"
                                      : "Activar Acceso Pro Completo"}
                                  </span>
                                </button>
                              </form>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
