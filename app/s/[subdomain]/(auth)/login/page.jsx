import { Suspense } from "react";
import { connection } from "next/server";
import TenantLoginForm from "@/components/Tenants/TenantLoginForm";

export const metadata = {
  title: "Organization Sign In | MediCore",
  description: "Sign in to your MediCore organization workspace.",
  robots: {
    index: false,
    follow: false,
  },
};

async function TenantLoginContent() {
  // Resolve host-specific tenant context at request time, inside Suspense.
  await connection();

  return <TenantLoginForm />;
}

function TenantLoginFallback() {
  return (
    <div className="flex min-h-[calc(100dvh-2rem)] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2256da] border-t-transparent" />
    </div>
  );
}

export default function TenantLoginPage() {
  return (
    <Suspense fallback={<TenantLoginFallback />}>
      <TenantLoginContent />
    </Suspense>
  );
}
