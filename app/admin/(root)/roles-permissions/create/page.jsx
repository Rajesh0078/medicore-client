import React, { Suspense } from "react";
import { connection } from "next/server";
import CreateRoleForm from "@/components/Admin/CreateRoleForm";
import CreateRoleFormSkeleton from "@/components/Admin/CreateRoleFormSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function CreateRolePage() {
  return (
    <Suspense fallback={<CreateRoleFormSkeleton />}>
      <CreateRoleContent />
    </Suspense>
  );
}

async function CreateRoleContent() {
  await connection();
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
