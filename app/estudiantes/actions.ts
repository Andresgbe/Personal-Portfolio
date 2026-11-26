"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

export type StudentAuthState = {
  error?: string;
  success?: string;
};

export async function signInStudent(
  _prev: StudentAuthState,
  formData: FormData,
): Promise<StudentAuthState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "El servidor de cuentas está en modo demostración. Puedes explorar todos los módulos gratuitos libremente.",
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = String(formData.get("next") ?? "/estudiantes").trim();

  if (!email || !password) {
    return { error: "Por favor ingresa tu correo y contraseña." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Correo o contraseña incorrectos. Verifica tus datos." };
  }

  redirect(nextPath.startsWith("/") ? nextPath : "/estudiantes");
}

export async function registerStudent(
  _prev: StudentAuthState,
  formData: FormData,
): Promise<StudentAuthState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "El registro en base de datos requiere configurar las variables de Supabase. Mientras tanto, todos los módulos gratuitos están abiertos.",
    };
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = String(formData.get("next") ?? "/estudiantes").trim();

  if (!fullName || !email || !password) {
    return { error: "Completa tu nombre, correo y una contraseña." };
  }

  if (password.length < 6) {
    return { error: "La contraseña debe tener al menos 6 caracteres." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
        account_type: "student",
      },
    },
  });

  if (error) {
    return {
      error:
        "No pudimos crear la cuenta. Verifica si ya estás registrado con ese correo.",
    };
  }

  if (data.session) {
    redirect(nextPath.startsWith("/") ? nextPath : "/estudiantes");
  }

  return {
    success:
      "¡Cuenta creada con éxito! Ya puedes iniciar sesión con tu correo y contraseña.",
  };
}

export async function signOutStudent() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/academia");
}

export async function toggleLessonProgress(
  courseId: string,
  courseSlug: string,
  lessonId: string,
) {
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // Ensure student profile exists
  await supabase.from("student_profiles").upsert(
    {
      id: user.id,
      email: user.email ?? "",
      full_name: String(user.user_metadata?.full_name ?? ""),
      phone: String(user.user_metadata?.phone ?? ""),
    },
    { onConflict: "id" },
  );

  const { data: existing } = await supabase
    .from("course_enrollments")
    .select("id, completed_lesson_ids")
    .eq("user_id", user.id)
    .eq("course_id", courseId)
    .maybeSingle();

  if (!existing) {
    await supabase.from("course_enrollments").insert({
      user_id: user.id,
      course_id: courseId,
      access_level: "free",
      status: "active",
      completed_lesson_ids: [lessonId],
    });
  } else {
    const current: string[] = Array.isArray(existing.completed_lesson_ids)
      ? existing.completed_lesson_ids
      : [];
    const updated = current.includes(lessonId)
      ? current.filter((id) => id !== lessonId)
      : [...current, lessonId];

    await supabase
      .from("course_enrollments")
      .update({
        completed_lesson_ids: updated,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id);
  }

  revalidatePath(`/estudiantes/cursos/${courseSlug}`);
  revalidatePath(`/academia/${courseSlug}`);
  revalidatePath("/estudiantes");
}
