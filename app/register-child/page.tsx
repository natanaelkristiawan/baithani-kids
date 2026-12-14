import { requireParent } from "@/lib/auth";
import { RegisterChildForm } from "./register-child-form";

export default async function RegisterChildPage() {
  await requireParent();
  return <RegisterChildForm />;
}
