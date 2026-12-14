import { createClient } from "@/lib/supabase/server";
import { PARENT_NAME, SERVICE_DATE } from "@/lib/config";
import {
  events as fallbackEvents,
  featuredEvent as fallbackFeaturedEvent,
  featuredLesson as fallbackFeaturedLesson,
  initiallyPresent,
  kids as fallbackKids,
  lessonBySlug,
  lessons as fallbackLessons,
  parentKidIds,
  parentReport,
  teachers as fallbackTeachers,
  type Event,
  type Kid,
  type Lesson,
  type SchoolClass,
  type Teacher,
} from "@/lib/data";

export type LessonWithFlags = Lesson & { isFeatured: boolean };
export type EventWithFlags = Event & { isFeatured: boolean };
export type KidWithReport = Kid & {
  report: { present: number; total: number; sundays: string[] };
};

function fallback<T>(scope: string, error: unknown, value: T): T {
  console.warn(`[supabase] ${scope} failed, showing mock data:`, error);
  return value;
}

type KidRow = {
  id: string;
  name: string;
  age: number | null;
  class: SchoolClass;
  avatar_url: string | null;
  sort: number;
  in_attendance: boolean;
  parents: { name: string } | null;
};

type LessonRow = {
  slug: string;
  title: string;
  reference: string;
  verse: string | null;
  date_label: string | null;
  tag: string | null;
  month: string | null;
  day: string | null;
  pastel: string | null;
  theme: string | null;
  summary: string[] | null;
  memory_verse: string | null;
  memory_ref: string | null;
  attachment_name: string | null;
  attachment_size: string | null;
  is_featured: boolean;
};

type EventRow = {
  id: string;
  title: string;
  month: string | null;
  day: string | null;
  when_label: string | null;
  tag: string | null;
  pastel: string | null;
  description: string | null;
  location: string | null;
  time_label: string | null;
  is_featured: boolean;
};

type TeacherRow = {
  id: string;
  name: string;
  class: SchoolClass;
  avatar_url: string | null;
  on_duty: boolean;
};

function fallbackKid(kid: (typeof fallbackKids)[number]): Kid {
  return { ...kid };
}

function mapKid(row: KidRow): Kid {
  return {
    id: row.id,
    name: row.name,
    age: row.age ?? 0,
    className: row.class,
    avatar: row.avatar_url ?? undefined,
    parentName: row.parents?.name ?? "",
  };
}

function mapLesson(row: LessonRow): LessonWithFlags {
  return {
    slug: row.slug,
    title: row.title,
    reference: row.reference,
    verse: row.verse ?? "",
    date: row.date_label ?? "",
    tag: row.tag ?? "",
    month: row.month ?? "",
    day: row.day ?? "",
    pastel: row.pastel ?? "",
    theme: row.theme ?? undefined,
    summary: row.summary ?? [],
    memoryVerse: row.memory_verse ?? "",
    memoryRef: row.memory_ref ?? "",
    attachment: row.attachment_name
      ? { name: row.attachment_name, size: row.attachment_size ?? "" }
      : undefined,
    isFeatured: row.is_featured,
  };
}

function mapEvent(row: EventRow): EventWithFlags {
  return {
    id: row.id,
    title: row.title,
    month: row.month ?? "",
    day: row.day ?? "",
    when: row.when_label ?? "",
    tag: row.tag ?? "",
    pastel: row.pastel ?? "",
    description: row.description ?? undefined,
    location: row.location ?? undefined,
    timeLabel: row.time_label ?? undefined,
    isFeatured: row.is_featured,
  };
}

function mapTeacher(row: TeacherRow): Teacher {
  return {
    id: row.id,
    name: row.name,
    className: row.class,
    avatar: row.avatar_url ?? undefined,
    pastel: row.class === "Toddlers" ? "bg-pastel-purple" : "bg-pastel-coral",
    onDuty: row.on_duty,
  };
}

export async function getKids(): Promise<Kid[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("kids")
    .select("id, name, age, class, avatar_url, sort, in_attendance, parents!kids_parent_id_fkey(name)")
    .order("sort");
  if (error) return fallback("getKids", error.message, fallbackKids.map(fallbackKid));
  return (data as unknown as KidRow[]).map(mapKid);
}

export async function getAttendancePage(): Promise<{
  kids: Kid[];
  present: string[];
}> {
  const supabase = await createClient();
  const { data: kidRows, error: kidsError } = await supabase
    .from("kids")
    .select("id, name, age, class, avatar_url, sort, in_attendance, parents!kids_parent_id_fkey(name)")
    .eq("in_attendance", true)
    .order("name");
  const { data: attendance, error: attendanceError } = await supabase
    .from("attendance")
    .select("kid_id, status")
    .eq("service_date", SERVICE_DATE);

  if (kidsError || attendanceError) {
    return fallback("getAttendancePage", kidsError?.message ?? attendanceError?.message, {
      kids: fallbackKids
        .filter((kid) => kid.id !== "leo")
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(fallbackKid),
      present: initiallyPresent,
    });
  }

  return {
    kids: (kidRows as unknown as KidRow[]).map(mapKid),
    present: (attendance as { kid_id: string; status: string }[])
      .filter((row) => row.status === "present")
      .map((row) => row.kid_id),
  };
}

export async function getDashboard(): Promise<{
  present: number;
  total: number;
}> {
  const supabase = await createClient();
  const [kids, attendance] = await Promise.all([
    supabase.from("kids").select("id", { count: "exact", head: true }),
    supabase
      .from("attendance")
      .select("kid_id, status")
      .eq("service_date", SERVICE_DATE)
      .eq("status", "present"),
  ]);
  if (kids.error || attendance.error) {
    return fallback("getDashboard", kids.error?.message ?? attendance.error?.message, {
      present: initiallyPresent.length,
      total: fallbackKids.length,
    });
  }
  return {
    present: attendance.data.length,
    total: kids.count ?? 0,
  };
}

export async function getLessons(): Promise<LessonWithFlags[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("lessons").select("*").order("sort");
  if (error) {
    return fallback(
      "getLessons",
      error.message,
      [fallbackFeaturedLesson, ...fallbackLessons].map((lesson) => ({
        ...lesson,
        isFeatured: lesson.slug === fallbackFeaturedLesson.slug,
      })),
    );
  }
  return (data as unknown as LessonRow[]).map(mapLesson);
}

export async function getLesson(slug: string): Promise<LessonWithFlags | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("lessons")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    const local = lessonBySlug(slug);
    return fallback(
      "getLesson",
      error.message,
      local && { ...local, isFeatured: false },
    );
  }
  return data ? mapLesson(data as unknown as LessonRow) : undefined;
}

export async function getEvents(): Promise<EventWithFlags[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("events").select("*").order("sort");
  if (error) {
    return fallback("getEvents", error.message, [
      { ...fallbackFeaturedEvent, isFeatured: true },
      ...fallbackEvents.map((event) => ({ ...event, isFeatured: false })),
    ]);
  }
  return (data as unknown as EventRow[]).map(mapEvent);
}

export async function getEvent(id: string): Promise<EventWithFlags | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    const local = [fallbackFeaturedEvent, ...fallbackEvents].find(
      (event) => event.id === id,
    );
    return fallback(
      "getEvent",
      error.message,
      local && { ...local, isFeatured: local.id === fallbackFeaturedEvent.id },
    );
  }
  return data ? mapEvent(data as unknown as EventRow) : undefined;
}

export async function getTeachers(): Promise<Teacher[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("teachers").select("*").order("sort");
  if (error) return fallback("getTeachers", error.message, fallbackTeachers);
  return (data as unknown as TeacherRow[]).map(mapTeacher);
}

function shortDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export async function getParentDashboard(parentId: string): Promise<{
  parentName: string;
  parentAvatar?: string;
  kids: KidWithReport[];
}> {
  const supabase = await createClient();
  const { data: parent, error: parentError } = await supabase
    .from("parents")
    .select("id, name, avatar_url")
    .eq("id", parentId)
    .maybeSingle();

  if (parentError || !parent) {
    return fallback("getParentDashboard", parentError?.message ?? "parent not found", {
      parentName: PARENT_NAME,
      parentAvatar: "/avatars/budi.svg",
      kids: parentKidIds.map((id) => ({
        ...fallbackKids.find((kid) => kid.id === id)!,
        report: { ...parentReport },
      })),
    });
  }

  const { data: links, error: linksError } = await supabase
    .from("parent_links")
    .select("kid_id")
    .eq("parent_id", parent.id);
  const kidIds = (links ?? []).map((link) => link.kid_id);

  const { data: kidRows, error: kidsError } = await supabase
    .from("kids")
    .select("id, name, age, class, avatar_url, sort, in_attendance, parents!kids_parent_id_fkey(name)")
    .in("id", kidIds)
    .order("name");

  if (linksError || kidsError) {
    return fallback("getParentDashboard kids", linksError?.message ?? kidsError?.message, {
      parentName: parent.name,
      parentAvatar: parent.avatar_url ?? undefined,
      kids: parentKidIds.map((id) => ({
        ...fallbackKids.find((kid) => kid.id === id)!,
        report: { ...parentReport },
      })),
    });
  }

  const { data: attendance } = await supabase
    .from("attendance")
    .select("kid_id, service_date, status")
    .in("kid_id", kidIds)
    .order("service_date", { ascending: false });

  const rows = (attendance ?? []) as {
    kid_id: string;
    service_date: string;
    status: string;
  }[];

  return {
    parentName: parent.name,
    parentAvatar: parent.avatar_url ?? undefined,
    kids: (kidRows as unknown as KidRow[]).map((row) => {
      const recent = rows.filter((entry) => entry.kid_id === row.id).slice(0, 4);
      return {
        ...mapKid(row),
        report: {
          present: recent.filter((entry) => entry.status === "present").length,
          total: recent.length,
          sundays: [...recent]
            .reverse()
            .map((entry) => shortDate(entry.service_date)),
        },
      };
    }),
  };
}

export async function saveAttendance(
  presentIds: string[],
  recordedBy: string,
): Promise<string | null> {
  const supabase = await createClient();
  const { data: kids, error: kidsError } = await supabase
    .from("kids")
    .select("id")
    .eq("in_attendance", true);
  if (kidsError) return kidsError.message;

  const rows = (kids as { id: string }[]).map((kid) => ({
    kid_id: kid.id,
    service_date: SERVICE_DATE,
    status: presentIds.includes(kid.id) ? "present" : "absent",
    recorded_by: recordedBy,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from("attendance")
    .upsert(rows, { onConflict: "kid_id,service_date" });
  return error?.message ?? null;
}

export async function registerChild(
  input: {
    name: string;
    nickname: string;
    birthDate: string | null;
    age: number | null;
    className: SchoolClass;
    notes: string;
  },
  parentId: string,
): Promise<string | null> {
  const supabase = await createClient();

  const { data: last } = await supabase
    .from("kids")
    .select("sort")
    .order("sort", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: kid, error } = await supabase
    .from("kids")
    .insert({
      name: input.name,
      nickname: input.nickname || null,
      birth_date: input.birthDate,
      age: input.age,
      class: input.className,
      notes: input.notes || null,
      parent_id: parentId,
      sort: (last?.sort ?? 0) + 1,
    })
    .select("id")
    .single();
  if (error) return error.message;

  if (kid?.id) {
    await supabase
      .from("parent_links")
      .insert({ parent_id: parentId, kid_id: kid.id });
  }
  return null;
}

export type ParentAttendance = {
  kid: Kid;
  rows: { label: string; status: "present" | "absent" }[];
};

export async function getParentAttendance(
  parentId: string,
): Promise<ParentAttendance[]> {
  const supabase = await createClient();
  const { data: links, error: linksError } = await supabase
    .from("parent_links")
    .select("kid_id")
    .eq("parent_id", parentId);
  if (linksError) {
    return fallback(
      "getParentAttendance",
      linksError.message,
      parentKidIds.map((id) => ({
        kid: fallbackKids.find((kid) => kid.id === id)!,
        rows: parentReport.sundays.map((label) => ({
          label,
          status: "present" as const,
        })),
      })),
    );
  }

  const kidIds = (links ?? []).map((link) => link.kid_id);
  if (kidIds.length === 0) return [];

  const [{ data: kidRows, error: kidsError }, { data: attendance }] =
    await Promise.all([
      supabase
        .from("kids")
        .select("id, name, age, class, avatar_url, sort, in_attendance, parents!kids_parent_id_fkey(name)")
        .in("id", kidIds)
        .order("name"),
      supabase
        .from("attendance")
        .select("kid_id, service_date, status")
        .in("kid_id", kidIds)
        .order("service_date", { ascending: false }),
    ]);

  if (kidsError) {
    return fallback(
      "getParentAttendance kids",
      kidsError.message,
      parentKidIds.map((id) => ({
        kid: fallbackKids.find((kid) => kid.id === id)!,
        rows: parentReport.sundays.map((label) => ({
          label,
          status: "present" as const,
        })),
      })),
    );
  }

  const rows = (attendance ?? []) as {
    kid_id: string;
    service_date: string;
    status: "present" | "absent";
  }[];

  return (kidRows as unknown as KidRow[]).map((row) => ({
    kid: mapKid(row),
    rows: rows
      .filter((entry) => entry.kid_id === row.id)
      .slice(0, 8)
      .map((entry) => ({
        label: shortDate(entry.service_date),
        status: entry.status,
      })),
  }));
}
