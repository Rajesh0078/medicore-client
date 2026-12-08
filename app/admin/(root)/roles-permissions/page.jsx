import React, { Suspense } from "react";
import { connection } from "next/server";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import RolesPermissionsWorkspace from "@/components/Admin/RolesPermissionsWorkspace";

const extractRoles = (response) => {
  if (Array.isArray(response)) return response;
  const candidates = [response?.roles, response?.items, response?.results, response?.data?.roles, response?.data?.items, response?.data?.results, response?.data];
  return candidates.find(Array.isArray) ?? [];
};

async function RolesPermissionsContent() {
  await connection();
  let roles = [];
  let loadError = null;
  try {
    const response = await apiFetch(apiRoutes["get-roles"], { method: "GET" });
    roles = extractRoles(response);
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Unable to load roles.";
  }
  return <RolesPermissionsWorkspace roles={roles} loadError={loadError} />;
}

export default function RolesPermissionsPage() {
  return <Suspense fallback={<div className="p-5"><div className="h-8 w-64 animate-pulse rounded-[6px] bg-slate-200" /><div className="mt-5 h-[520px] animate-pulse rounded-[6px] bg-slate-100" /></div>}><RolesPermissionsContent /></Suspense>;
}
