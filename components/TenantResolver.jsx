import { notFound } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";
import Sidebar from "./Tenants/Sidebar";
import Header from "./Tenants/Header";
import { TenantProvider } from "./Tenants/TenantContext";

const unwrapOrganization = (response) =>
  response?.organization || response?.data?.organization || response?.data || response;

export default async function TenantResolver({ children, subdomain }) {
  if (!subdomain || ["www", "admin", "app"].includes(subdomain.toLowerCase())) {
    notFound();
  }

  let organization;
  try {
    const response = await apiFetch(
      apiRoutes["get-organization-by-code"](subdomain),
      {
        method: "GET",
        includeAdminToken: false,
        redirectOnAuthError: false,
      },
    );
    organization = unwrapOrganization(response);
  } catch (error) {
    // A tenant lookup must never redirect visitors to the platform-admin login.
    // Treat missing or inaccessible tenant records as an invalid tenant URL.
    if (
      error instanceof ApiError &&
      [401, 403, 404].includes(error.status)
    ) {
      notFound();
    }

    console.error("Unable to resolve organization portal:", error);
    throw error;
  }

  if (!organization || organization?.success === false) notFound();

  return (
    <TenantProvider organization={organization} subdomain={subdomain}>
      <div className="min-h-screen bg-[#f5f7fb]">
        <Sidebar />
        <div className="min-h-screen lg:pl-[252px]">
          <Header />
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </div>
    </TenantProvider>
  );
}
