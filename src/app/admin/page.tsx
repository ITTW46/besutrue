import { isAuthenticated } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { LoginForm } from "@/components/admin/LoginForm";
import { AdminEditor } from "@/components/admin/AdminEditor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAuthenticated();

  if (!authed) {
    return <LoginForm />;
  }

  const content = await getContent();
  return <AdminEditor initialContent={content} />;
}
