import { Suspense } from "react";
import TenantResolver from "@/components/TenantResolver";

async function ResolvedOrganizationLayout({ children, params }) {
  const { subdomain } = await params;
  return <TenantResolver subdomain={subdomain}>{children}</TenantResolver>;
}

export default function OrganizationPortalLayout({ children, params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f5f7fb]">
          <div className="h-16 border-b border-slate-200 bg-white" />
          <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-7 w-48 animate-pulse rounded-[6px] bg-slate-200" />
            <div className="mt-6 h-40 animate-pulse rounded-[6px] bg-slate-200" />
          </div>
        </div>
      }
    >
      <ResolvedOrganizationLayout params={params}>
        {children}
      </ResolvedOrganizationLayout>
    </Suspense>
  );
}
