import {
  fallbackCourses,
  type Course,
  type CourseAccessType,
  type CourseLesson,
  type CourseLevel,
  type LessonResource,
  type StudentEnrollment,
} from "@/data/courses";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: CourseLevel;
  access_type: CourseAccessType;
  price_usd: number;
  duration_label: string;
  color: string;
  cover_url: string | null;
  is_published: boolean;
  sort_order: number;
};

type LessonRow = {
  id: string;
  course_id: string;
  slug: string;
  module_title: string;
  title: string;
  summary: string;
  duration_minutes: number;
  is_free_preview: boolean;
  video_url: string | null;
  content_md: string;
  resources_json: unknown;
  sort_order: number;
};

type EnrollmentRow = {
  course_id: string;
  access_level: "free" | "full";
  status: "active" | "expired" | "revoked";
  completed_lesson_ids: string[] | null;
};

function parseResources(raw: unknown): readonly LessonResource[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is LessonResource =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as Record<string, unknown>).label === "string" &&
      typeof (item as Record<string, unknown>).url === "string",
  );
}

function mapLesson(row: LessonRow): CourseLesson {
  return {
    id: row.id,
    courseId: row.course_id,
    slug: row.slug,
    moduleTitle: row.module_title,
    title: row.title,
    summary: row.summary,
    durationMinutes: row.duration_minutes,
    isFreePreview: row.is_free_preview,
    videoUrl: row.video_url ?? undefined,
    contentMd: row.content_md,
    resources: parseResources(row.resources_json),
    sortOrder: row.sort_order,
  };
}

function mapCourse(row: CourseRow, lessonRows: LessonRow[]): Course {
  const lessons = lessonRows
    .filter((l) => l.course_id === row.id)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(mapLesson);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    category: row.category,
    level: row.level,
    accessType: row.access_type,
    priceUsd: Number(row.price_usd ?? 0),
    durationLabel: row.duration_label,
    color: row.color,
    coverUrl: row.cover_url ?? undefined,
    isPublished: row.is_published,
    sortOrder: row.sort_order,
    lessons,
  };
}

export async function getPublishedCourses(): Promise<readonly Course[]> {
  if (!isSupabaseConfigured()) return fallbackCourses;

  try {
    const supabase = createPublicClient();
    const { data: courseRows, error } = await supabase
      .from("courses")
      .select(
        "id, slug, title, subtitle, description, category, level, access_type, price_usd, duration_label, color, cover_url, is_published, sort_order",
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !courseRows || courseRows.length === 0) {
      return fallbackCourses;
    }

    const ids = courseRows.map((c) => c.id);
    const { data: lessonRows } = await supabase
      .from("course_lessons")
      .select(
        "id, course_id, slug, module_title, title, summary, duration_minutes, is_free_preview, video_url, content_md, resources_json, sort_order",
      )
      .in("course_id", ids)
      .order("sort_order", { ascending: true });

    return (courseRows as CourseRow[]).map((row) =>
      mapCourse(row, (lessonRows as LessonRow[] | null) ?? []),
    );
  } catch {
    return fallbackCourses;
  }
}

export async function getCourseBySlug(
  slug: string,
): Promise<Course | undefined> {
  const courses = await getPublishedCourses();
  return courses.find((course) => course.slug === slug);
}

export async function getStudentEnrollments(): Promise<
  ReadonlyMap<string, StudentEnrollment>
> {
  const map = new Map<string, StudentEnrollment>();
  if (!isSupabaseConfigured()) return map;

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return map;

    const { data, error } = await supabase
      .from("course_enrollments")
      .select("course_id, access_level, status, completed_lesson_ids")
      .eq("user_id", user.id);

    if (error || !data) return map;

    for (const row of data as EnrollmentRow[]) {
      map.set(row.course_id, {
        courseId: row.course_id,
        accessLevel: row.access_level,
        status: row.status,
        completedLessonIds: row.completed_lesson_ids ?? [],
      });
    }
  } catch {
    // Fallback empty map when table isn't migrated yet
  }

  return map;
}
