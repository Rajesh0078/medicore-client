"use client";

import { usePathname } from "next/navigation";
import { HEADER_LINKS } from "@/lib/constants/adminNavigation";

export const useAdminNavigation = () => {
  const pathname = usePathname();

  const activeSection = Object.keys(HEADER_LINKS).find(
    (basePath) => pathname === basePath || pathname.startsWith(`${basePath}/`),
  );

  const subLinks = activeSection ? HEADER_LINKS[activeSection] : [];

  const activeSubLink = subLinks.find((link) => pathname === link.path);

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
