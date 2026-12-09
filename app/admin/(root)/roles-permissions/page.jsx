import RolesPermissionsWorkspace from "@/components/Admin/RolesPermissionsWorkspace";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const getRoles = async () => {
  const roles = await apiFetch(apiRoutes["get-roles"], {
    method: 'GET'
  })
  return roles?.data || [];
}

const getPermissions = async () => {
  const permissions = await apiFetch(apiRoutes["get-permissions"], {
    method: 'GET'
  })
  return permissions?.data || [];
}

export default async function RolesPermissionsPage() {
  const [permissions, roles] = await Promise.all([getPermissions(), getRoles()]);
  return <RolesPermissionsWorkspace roles={roles} allPermissions={permissions} />;
}
