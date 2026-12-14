import { getLessons, getParentDashboard } from "@/lib/db";
import { requireParent } from "@/lib/auth";
import { ParentView } from "./parent-view";

export default async function ParentDashboardPage() {
  const context = await requireParent();
  const [{ parentName, parentAvatar, kids }, lessons] = await Promise.all([
    getParentDashboard(context.parentId!),
    getLessons(),
  ]);
  const recent = ["david-and-goliath", "noahs-ark"]
    .map((slug) => lessons.find((lesson) => lesson.slug === slug))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson));

  return (
    <ParentView
      parentName={parentName}
      parentAvatar={parentAvatar}
      kids={kids}
      recent={recent}
    />
  );
}
