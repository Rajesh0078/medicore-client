import React, { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import AdminHeader from "@/components/Admin/AdminHeader";
import OrganizationWorkspace from "@/components/Admin/OrganizationWorkspace";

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

const getCode = (organization) =>
  organization?.organization_code ?? organization?.code ?? organization?.slug;

function OrganizationLoadError({ message, orgCode }) {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-100 px-4 py-10 sm:px-6">
      <section
        role="alert"
        className="mx-auto max-w-xl rounded-[6px] border border-rose-200 bg-white p-6"
      >
        <h1 className="text-sm font-semibold text-slate-900">
          Unable to load organization
        </h1>
        <p className="mt-2 text-xs leading-5 text-slate-600">
          MediCore could not retrieve the organization details. Check your
          session and API connection, then try again.
        </p>
        {message ? (
          <p className="mt-2 break-words rounded-[6px] bg-rose-50 px-3 py-2 text-[11px] text-rose-800">
            {message}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/admin/organizations"
            className="inline-flex h-8 items-center rounded-[6px] border border-header-muted px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Back to organizations
          </Link>
          <Link
            href={`/organizations/${encodeURIComponent(orgCode)}`}
            className="inline-flex h-8 items-center rounded-[6px] bg-primary-light px-3 text-xs font-medium text-white hover:opacity-90"
          >
            Retry
          </Link>
        </div>
      </section>
    </main>
  );
}

async function OrganizationContent({ orgCode }) {
  await connection();

  let response;
  try {
    response = await apiFetch(apiRoutes["get-organizations"], {
      method: "GET",
    });
  } catch (error) {
    console.error("Unable to load organization workspace:", error);
    return <OrganizationLoadError orgCode={orgCode} message={error instanceof Error ? error.message : null} />;
  }

  if (response?.success === false) {
    return (
      <OrganizationLoadError
        orgCode={orgCode}
        message={response?.message || "The organizations API returned an unsuccessful response."}
      />
    );
  }

  const organizations = extractOrganizations(response);
  const requestedCode = String(orgCode ?? "").trim().toLowerCase();

  const organization = organizations.find((item) =>
    String(getCode(item) ?? "").trim().toLowerCase() === requestedCode
  );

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
      <Suspense
        fallback={<div className="h-16 w-full bg-primary-gradient" aria-hidden="true" />}
      >
        <AdminHeader organizationWorkspace />
      </Suspense>
      <Suspense
        fallback={
          <div className="min-h-screen bg-slate-100 px-5 pt-24 text-xs text-slate-600">
            Loading organization…
          </div>
        }
      >
        <OrganizationRouteContent params={params} />
      </Suspense>
    </>
  );
}
