"use client";

import { usePathname } from "next/navigation";
import { HEADER_LINKS } from "@/lib/constants/adminNavigation";

export const useAdminNavigation = () => {
  const pathname = usePathname();

  const activeSection = Object.keys(HEADER_LINKS).find(
    (basePath) => pathname === basePath || pathname.startsWith(`${basePath}/`),
  );

  const subLinks = activeSection ? HEADER_LINKS[activeSection] : [];

  let activeSubLink = subLinks.find((link) => pathname === link.path);

  if (!activeSubLink && pathname.startsWith("/admin/organizations/")) {
    const orgCode = pathname.split("/").filter(Boolean)?.[2];
    if (orgCode && orgCode.toLowerCase().startsWith("org")) {
      activeSubLink = {
        title: "Organization Details",
        description: "View and manage organization details.",
        path: `/admin/organizations/${orgCode}`,
        actions: [],
      };
    }
  }

  return {
    pathname,
    activeSection,
    subLinks,
    activeSubLink,

    title: activeSubLink?.title || "Admin",
    description: activeSubLink?.description || "",
    actions: activeSubLink?.actions || [],

    isActive: (path) => pathname === path || pathname.startsWith(`${path}/`),
  };
};
