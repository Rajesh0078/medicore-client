import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import EditRoleForm from "@/components/Admin/EditRoleForm";

export const dynamic = "force-dynamic";

export default async function EditRolePage({ params }) {
  const { id } = await params;
  const [rolesResponse, permissionsResponse] = await Promise.all([
    apiFetch(apiRoutes["get-roles"], { method: "GET" }),
    apiFetch(apiRoutes["get-permissions"], { method: "GET" }),
  ]);
  const roles = rolesResponse?.data || [];
  const role = roles.find((item) => String(item.id) === String(id));
  if (!role) notFound();

  return <EditRoleForm role={role} allPermissions={permissionsResponse?.data || {}} />;
}
