"use client";

import { useSearchParams } from "next/navigation";
import { useTenant } from "@/components/Tenants/TenantContext";

const formatValue = (value) =>
  value === null || value === undefined || value === "" ? "—" : value;

export default function OrganizationPortalPage() {
  const { organization } = useTenant();
  const searchParams = useSearchParams();
  const section = searchParams.get("section") || "overview";
  const title = section === "overview"
    ? "Overview"
    : section.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  const facilityCount = Array.isArray(organization?.facilities)
    ? organization.facilities.length
    : organization?.facility_count ?? 0;
  const userCount = Array.isArray(organization?.users)
    ? organization.users.length
    : organization?.user_count ?? 0;

  return (
    <main>
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Organization workspace
        </p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">
          Manage your organization’s healthcare operations from one place.
        </p>
      </div>

      {section === "overview" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Facilities", facilityCount, "Registered locations"],
              ["Users", userCount, "Organization members"],
              ["Organization code", formatValue(organization?.organization_code || organization?.code), "Workspace identifier"],
              ["Status", formatValue(organization?.status || "Active"), "Organization status"],
            ].map(([label, value, description]) => (
              <section key={label} className="min-h-[112px] rounded-[6px] border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-medium text-slate-500">{label}</p>
                <p className="mt-3 truncate text-xl font-bold tracking-tight text-slate-900">{value}</p>
                <p className="mt-1 text-[10px] text-slate-400">{description}</p>
              </section>
            ))}
          </div>

          <section className="mt-5 rounded-[6px] border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">Organization information</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["Legal name", organization?.legal_name || organization?.name],
                ["Organization code", organization?.organization_code || organization?.code],
                ["Email", organization?.email || organization?.contact_email],
                ["Phone", organization?.phone || organization?.contact_phone],
                ["Website", organization?.website],
                ["Country", organization?.country],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-slate-100 pb-3">
                  <p className="text-[10px] font-medium text-slate-400">{label}</p>
                  <p className="mt-1 break-words text-xs font-medium text-slate-700">{formatValue(value)}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="rounded-[6px] border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 max-w-xl text-xs leading-5 text-slate-500">
            The {title.toLowerCase()} workspace is ready for this organization. Its management screen will appear here as the module is enabled.
          </p>
        </section>
      )}
    </main>
  );
}
