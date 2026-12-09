import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import RoleDetailsView from "@/components/Admin/RoleDetailsView";

export default async function ViewRolePage({ params }) {
  const { id } = await params;
  const [rolesResponse, permissionsResponse] = await Promise.all([
    apiFetch(apiRoutes["get-roles"], { method: "GET" }),
    apiFetch(apiRoutes["get-permissions"], { method: "GET" }),
  ]);

  const roles = Array.isArray(rolesResponse?.data) ? rolesResponse.data : [];
  const role = roles.find((item) => String(item.id) === String(id));
  if (!role) notFound();

  return <RoleDetailsView role={role} allPermissions={permissionsResponse?.data || {}} />;
}
