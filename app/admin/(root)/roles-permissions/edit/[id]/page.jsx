import React, { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import EditRoleForm from "@/components/Admin/EditRoleForm";
import EditRoleFormSkeleton from "@/components/Admin/EditRoleFormSkeleton";

export default function EditRolePage({ params }) {
  return (
    <Suspense fallback={<EditRoleFormSkeleton />}>
      <EditRoleContent params={params} />
    </Suspense>
  );
}

async function EditRoleContent({ params }) {
  await connection();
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
