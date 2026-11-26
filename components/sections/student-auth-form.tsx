"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  LockOpen,
  Sparkles,
  UserPlus,
} from "lucide-react";
import {
  registerStudent,
  signInStudent,
  type StudentAuthState,
} from "@/app/estudiantes/actions";
import { AgmLogo } from "@/components/ui/agm-logo";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const initialState: StudentAuthState = {};

export function StudentAuthForm() {
  const searchParams = useSearchParams();
  const initialMode =
    searchParams.get("mode") === "register" ? "register" : "login";
  const nextPath = searchParams.get("next") ?? "/estudiantes";

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [loginState, loginAction, isLoginPending] = useActionState(
    signInStudent,
    initialState,
  );
  const [registerState, registerAction, isRegisterPending] = useActionState(
    registerStudent,
    initialState,
  );

  return (
    <div className="hero-sky bg-tech-grid relative flex min-h-svh flex-col justify-center px-6 py-16">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <AgmLogo />
          <Link
            href="/academia"
            className="font-mono inline-flex items-center gap-1.5 text-xs text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            <span>Volver a Academia</span>
          </Link>
        </div>

        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl border border-secondary/35 bg-secondary/12 text-secondary">
              <GraduationCap className="size-5" />
            </span>
            <div>
              <p className="font-mono text-[11px] tracking-[0.15em] text-secondary uppercase">
                Portal de Estudiantes
              </p>
              <h1 className="font-display text-xl text-ink">
                {mode === "login"
                  ? "Ingresa a tu Aula Virtual"
                  : "Crea tu cuenta de estudiante"}
              </h1>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-ink/12 bg-bg/70 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                mode === "login"
                  ? "bg-primary text-bg shadow-sm"
                  : "text-ink/70 hover:text-ink"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                mode === "register"
                  ? "bg-primary text-bg shadow-sm"
                  : "text-ink/70 hover:text-ink"
              }`}
            >
              Registrarme gratis
            </button>
          </div>

          {mode === "login" ? (
            <form action={loginAction} className="mt-6 space-y-4">
              <input type="hidden" name="next" value={nextPath} />
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold text-ink/85"
                >
                  Correo electrónico
                </label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-ink/85"
                >
                  Contraseña
                </label>
                <input
                  id="login-password"
                  type="password"
                  name="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              {loginState.error && (
                <p className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-300">
                  {loginState.error}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoginPending}
                className=" inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-all hover:-translate-y-0.5 disabled:opacity-50"
              >
                <GraduationCap className="size-4" />
                <span>
                  {isLoginPending ? "Entrando al aula…" : "Entrar al Aula Virtual"}
                </span>
              </button>
            </form>
          ) : (
            <form action={registerAction} className="mt-6 space-y-4">
              <input type="hidden" name="next" value={nextPath} />
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-semibold text-ink/85"
                >
                  Nombre completo
                </label>
                <input
                  id="reg-name"
                  type="text"
                  name="fullName"
                  required
                  placeholder="Ej. Carlos Mendoza"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold text-ink/85"
                >
                  Correo electrónico
                </label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-semibold text-ink/85"
                >
                  WhatsApp / Teléfono{" "}
                  <span className="font-normal text-ink/45">(opcional)</span>
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  name="phone"
                  placeholder="+58 414-0000000"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-xs font-semibold text-ink/85"
                >
                  Crea una contraseña
                </label>
                <input
                  id="reg-password"
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Mínimo 6 caracteres"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/15 bg-bg/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-primary focus:outline-none"
                />
              </div>

              {registerState.error && (
                <p className="rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-300">
                  {registerState.error}
                </p>
              )}

              {registerState.success && (
                <p className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3 text-xs text-emerald-300">
                  {registerState.success}
                </p>
              )}

              <button
                type="submit"
                disabled={isRegisterPending}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-bg shadow-[0_8px_20px_-6px_rgba(232,112,58,0.55)] transition-all hover:-translate-y-0.5 disabled:opacity-50"
              >
                <UserPlus className="size-4" />
                <span>
                  {isRegisterPending
                    ? "Creando tu cuenta…"
                    : "Crear cuenta y explorar gratis"}
                </span>
              </button>
            </form>
          )}

          <div className="mt-6 space-y-2 border-t border-ink/10 pt-4 text-xs text-muted">
            <p className="flex items-center gap-2">
              <LockOpen className="size-3.5 text-emerald-400" />
              <span>Acceso inmediato a todos los módulos gratuitos</span>
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="size-3.5 text-secondary" />
              <span>Guarda tu progreso y descarga plantillas y recursos</span>
            </p>
            <p className="flex items-center gap-2">
              <Sparkles className="size-3.5 text-primary" />
              <span>
                <Link
                  href="/estudiantes"
                  className="text-ink underline underline-offset-4 hover:text-primary"
                >
                  También puedes explorar el aula en modo invitado →
                </Link>
              </span>
            </p>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
