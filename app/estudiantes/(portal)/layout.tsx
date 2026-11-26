import Link from "next/link";
import type { ReactNode } from "react";
import {
  BookOpen,
  GraduationCap,
  Home,
  LogIn,
  LogOut,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { signOutStudent } from "@/app/estudiantes/actions";
import { AgmLogo } from "@/components/ui/agm-logo";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

export default async function StudentPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  let userEmail: string | null = null;
  let userName: string | null = null;
  let isAdmin = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        userEmail = user.email ?? null;
        userName =
          typeof user.user_metadata?.full_name === "string" &&
          user.user_metadata.full_name.trim()
            ? user.user_metadata.full_name.trim()
            : null;
        isAdmin =
          user.app_metadata?.role === "admin" ||
          user.user_metadata?.account_type !== "student";
      }
    } catch {
      userEmail = null;
    }
  }

  return (
    <div className="section-sky bg-tech-grid min-h-svh text-ink">
      {/* Top Navbar dedicated to the Student Portal */}
      <header className="sticky top-0 z-40 border-b border-ink/12 bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-6">
            <AgmLogo />
            <span className="font-mono hidden items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/12 px-3 py-1 text-[11px] font-medium text-secondary sm:inline-flex">
              <GraduationCap className="size-3.5" />
              <span>Aula Virtual</span>
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/estudiantes"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink/80 transition-colors hover:bg-ink/8 hover:text-ink"
            >
              <BookOpen className="size-3.5 text-secondary" />
              <span>Mis Cursos</span>
            </Link>

            <Link
              href="/academia"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink/70 transition-colors hover:bg-ink/8 hover:text-ink"
            >
              <Home className="size-3.5" />
              <span>Catálogo</span>
            </Link>

            {isAdmin && (
              <Link
                href="/admin/courses"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-primary/35 bg-primary/12 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-bg"
              >
                <ShieldCheck className="size-3.5" />
                <span>Admin Academia</span>
              </Link>
            )}

            <MotionToggle />

            {userEmail ? (
              <div className="flex items-center gap-2 border-l border-ink/12 pl-3">
                <span className="font-mono hidden max-w-[160px] truncate text-xs text-ink/75 md:inline">
                  {userName ?? userEmail}
                </span>
                <form action={signOutStudent}>
                  <button
                    type="submit"
                    title="Cerrar sesión"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-surface/70 px-3 py-1.5 text-xs text-ink/75 transition-colors hover:border-primary/40 hover:text-ink"
                  >
                    <LogOut className="size-3.5" />
                    <span className="hidden sm:inline">Salir</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex items-center gap-2 border-l border-ink/12 pl-3">
                <Link
                  href="/estudiantes/acceso"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ink/20 bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-secondary/45"
                >
                  <LogIn className="size-3.5 text-secondary" />
                  <span>Entrar</span>
                </Link>
                <Link
                  href="/estudiantes/acceso?mode=register"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-bg shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <UserPlus className="size-3.5" />
                  <span className="hidden sm:inline">Registro gratis</span>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-12">{children}</main>
    </div>
  );
}
