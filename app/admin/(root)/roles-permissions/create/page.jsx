import CreateRoleForm from "@/components/Admin/CreateRoleForm";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

import React, { Suspense } from 'react'

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreateRolePage />
    </Suspense>
  )
}

export default page

async function CreateRolePage() {
  let permissions = {};
  let permissionLoadError = false;

  try {
    const response = await apiFetch(apiRoutes["get-permissions"], { method: "GET" });
    permissions = response?.data || {};
  } catch (error) {
    console.error("Unable to load role permission catalog:", error);
    permissionLoadError = true;
  }

  return <CreateRoleForm allPermissions={permissions} permissionLoadError={permissionLoadError} />;
}
