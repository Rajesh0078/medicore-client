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

export default async function TenantLoginPage() {
  // Tenant login is host-specific and must be rendered per request.
  // Keep request-time rendering outside metadata generation.
  await connection();

  return <TenantLoginForm />;
}
