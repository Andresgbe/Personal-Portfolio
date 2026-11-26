"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function grantFullCourseAccess(formData: FormData) {
  const userId = String(formData.get("userId") ?? "").trim();
  const courseId = String(formData.get("courseId") ?? "").trim();
  const accessLevel =
    String(formData.get("accessLevel") ?? "full") === "free" ? "free" : "full";

  if (!userId || !courseId) return;

  const supabase = await createClient();
  await supabase.from("course_enrollments").upsert(
    {
      user_id: userId,
      course_id: courseId,
      access_level: accessLevel,
      status: "active",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,course_id" },
  );

  revalidatePath("/admin/courses");
  revalidatePath("/estudiantes");
  revalidatePath("/academia");
}
