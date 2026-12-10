import { headers } from "next/headers";
import { notFound } from "next/navigation";
import TenantProvider from "./Tenants/TenantContext";
import Sidebar from "./Tenants/Sidebar";
import Header from "./Tenants/Header";

const demoOrganization = {
  id: "org_demo_001",
  name: "Sunrise Healthcare",
  legal_name: "Sunrise Healthcare Group",
  organization_code: "SUNRISE",
  status: "Active",
  email: "admin@sunrisehealth.in",
  phone: "+91 891 456 7800",
  website: "www.sunrisehealth.in",
  country: "India",
  city: "Visakhapatnam",
  facility_count: 4,
  user_count: 128,
  facilities: [
    { id: "fac_001", name: "Sunrise Multispeciality Hospital", type: "Hospital", city: "Visakhapatnam", status: "Operational" },
    { id: "fac_002", name: "Sunrise City Clinic", type: "Clinic", city: "Visakhapatnam", status: "Operational" },
    { id: "fac_003", name: "Sunrise Diagnostics", type: "Diagnostic centre", city: "Visakhapatnam", status: "Operational" },
    { id: "fac_004", name: "Sunrise Pharmacy", type: "Pharmacy", city: "Visakhapatnam", status: "Maintenance" },
  ],
};

export default async function TenantResolver({ children }) {
  const requestHeaders = await headers();
  const hostname = requestHeaders.get("host")?.split(":")[0] || "";
  const parts = hostname.split(".");
  const subdomain = parts.length > 2 ? parts[0] : "sunrise";

  if (["www", "admin", "app"].includes(subdomain.toLowerCase())) notFound();

  return (
    <TenantProvider organization={demoOrganization} subdomain={subdomain}>
      <div className="min-h-screen bg-[#f5f7fb]">
        <Sidebar />
        <div className="min-h-screen lg:pl-[252px]">
          <Header />
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </div>
      </div>
    </TenantProvider>
  );
}
