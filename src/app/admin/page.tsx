import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/seo/auth";

export default async function AdminRedirectPage() {
  const session = await getAdminSession();
  redirect(session ? "/admin-seo" : "/login");
}
