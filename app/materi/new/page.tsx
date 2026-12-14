import { requireTeacher } from "@/lib/auth";
import { MateriForm } from "./materi-form";

export default async function AddMateriPage() {
  await requireTeacher();
  return <MateriForm />;
}
