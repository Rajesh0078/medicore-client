import TenantResolver from "@/components/TenantResolver";

export default async function OrganizationPortalLayout({ children, params }) {
  const { subdomain } = await params;
  return <TenantResolver subdomain={subdomain}>{children}</TenantResolver>;
}
