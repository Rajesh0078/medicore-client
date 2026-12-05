import React, { Suspense } from "react";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import OrganizationsOverview from "@/components/Admin/OrganizationsOverview";
import OrganizationsOverviewSkeleton from "@/components/Admin/OrganizationsOverviewSkeleton";

const extractOrganizations = (response) => {
  if (Array.isArray(response)) return response;
  const candidates = [
    response?.organizations,
    response?.items,
    response?.results,
    response?.data?.organizations,
    response?.data?.items,
    response?.data?.results,
    response?.data,
  ];
  return candidates.find(Array.isArray) ?? [];
};

async function OrganizationsOverviewContent() {
  let organizations = [];
  let loadError = null;

  try {
    const response = await apiFetch(apiRoutes["get-organizations"], { method: "GET" });
    organizations = extractOrganizations(response);
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Unexpected API error";
  }

  return <OrganizationsOverview organizations={organizations} loadError={loadError} />;
}

export default function OrganizationsPage() {
  return (
    <Suspense fallback={<OrganizationsOverviewSkeleton />}>
      <OrganizationsOverviewContent />
    </Suspense>
  );
}
