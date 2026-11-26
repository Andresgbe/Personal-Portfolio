import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const ADMIN_PREFIX = "/admin";
const ADMIN_LOGIN_PATH = "/admin/login";
const STUDENTS_PREFIX = "/estudiantes";
const STUDENTS_AUTH_PATH = "/estudiantes/acceso";

function isUserAdmin(user: {
  email?: string;
  app_metadata?: Record<string, unknown>;
  user_metadata?: Record<string, unknown>;
} | null): boolean {
  if (!user) return false;
  if (user.app_metadata?.role === "admin") return true;
  // Backward compatibility: if user was not registered via student portal, treat as admin owner
  if (user.user_metadata?.account_type !== "student") return true;
  return false;
}

// Called from the root proxy.ts on every request. Refreshes the auth
// cookie and gates /admin/* — this is the single source of truth for admin
// access; app/admin/layout.tsx also checks, but only to render the nav.
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // getUser() (not getSession()) actually revalidates against the auth
  // server rather than trusting a potentially-stale local cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isAdminRoute = path.startsWith(ADMIN_PREFIX);
  const isAdminLoginRoute = path === ADMIN_LOGIN_PATH;
  const isStudentRoute = path.startsWith(STUDENTS_PREFIX);
  const isStudentAuthRoute = path.startsWith(STUDENTS_AUTH_PATH);

  // 1. Protect /admin/*: must be authenticated AND admin
  if (isAdminRoute && !isAdminLoginRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = ADMIN_LOGIN_PATH;
      return NextResponse.redirect(url);
    }
    if (!isUserAdmin(user)) {
      const url = request.nextUrl.clone();
      url.pathname = STUDENTS_PREFIX;
      return NextResponse.redirect(url);
    }
  }

  if (isAdminLoginRoute && user && isUserAdmin(user)) {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_PREFIX;
    return NextResponse.redirect(url);
  }

  // 2. If a logged-in student visits /estudiantes/acceso, redirect straight to their aula
  if (isStudentRoute && isStudentAuthRoute && user) {
    const url = request.nextUrl.clone();
    url.pathname = STUDENTS_PREFIX;
    return NextResponse.redirect(url);
  }

  return response;
}
