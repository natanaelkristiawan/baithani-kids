import { getKids } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { KidsView } from "./kids-view";

export default async function KidsPage() {
  await requireTeacher();
  const kids = await getKids();
  return <KidsView kids={kids} />;
}
