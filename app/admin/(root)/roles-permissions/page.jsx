import React, { Suspense } from "react";
import { connection } from "next/server";
import RolesPermissionsWorkspace from "@/components/Admin/RolesPermissionsWorkspace";
import RolesPermissionsWorkspaceSkeleton from "@/components/Admin/RolesPermissionsWorkspaceSkeleton";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

export default function RolesPermissionsPage() {
  return (
    <Suspense fallback={<RolesPermissionsWorkspaceSkeleton />}>
      <RolesPermissionsContent />
    </Suspense>
  );
}

async function RolesPermissionsContent() {
  await connection();
  const [permissions, roles] = await Promise.all([
    apiFetch(apiRoutes["get-permissions"], { method: "GET" }),
    apiFetch(apiRoutes["get-roles"], { method: "GET" }),
  ]);

  return (
    <RolesPermissionsWorkspace
      roles={roles?.data || []}
      allPermissions={permissions?.data || {}}
    />
  );
}
