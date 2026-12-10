import TenantResolver from "@/components/TenantResolver";
import { Suspense } from "react";

export default function TenantLayout({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-[#f5f7fb]" />}>
      <TenantResolver>{children}</TenantResolver>
    </Suspense>
  );
}
