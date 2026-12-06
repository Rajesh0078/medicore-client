import React, { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import AdminHeader from "@/components/Admin/AdminHeader";
import OrganizationWorkspace from "@/components/Admin/OrganizationWorkspace";

const extractOrganizations = (response) => {
  if (Array.isArray(response)) return response;
  const candidates = [response?.organizations, response?.items, response?.results, response?.data?.organizations, response?.data?.items, response?.data?.results, response?.data];
  return candidates.find(Array.isArray) ?? [];
};
const getCode = (item) => item?.organization_code ?? item?.code ?? item?.slug;

async function OrganizationContent({ orgCode }) {
  await connection();
  let organizations = [];
  try {
    const response = await apiFetch(apiRoutes["get-organizations"], { method: "GET" });
    organizations = extractOrganizations(response);
  } catch (error) {
    console.error("Unable to load organization workspace:", error);
  }
  const organization = organizations.find((item) => String(getCode(item)).toLowerCase() === decodeURIComponent(orgCode).toLowerCase());
  if (!organization) notFound();
  return <OrganizationWorkspace organization={organization} />;
}

async function OrganizationRouteContent({ params }) {
  const { orgCode } = await params;
  return <OrganizationContent orgCode={orgCode} />;
}

export default function OrganizationPage({ params }) {
  return (
    <>
      <AdminHeader organizationWorkspace />
      <Suspense fallback={<div className="min-h-screen bg-slate-100 px-5 pt-24 text-xs text-slate-600">Loading organization…</div>}>
        <OrganizationRouteContent params={params} />
      </Suspense>
    </>
  );
}
