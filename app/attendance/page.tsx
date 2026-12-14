import { getAttendancePage } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { AttendanceView } from "./attendance-view";

export default async function AttendancePage() {
  await requireTeacher();
  const { kids, present } = await getAttendancePage();
  return <AttendanceView kids={kids} initialPresent={present} />;
}
