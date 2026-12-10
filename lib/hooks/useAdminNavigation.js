"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { HEADER_LINKS } from "@/lib/constants/adminNavigation";

export const useAdminNavigation = () => {
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();

  const activeSection = Object.keys(HEADER_LINKS).find(
    (basePath) => pathname === basePath || pathname.startsWith(`${basePath}/`),
  );

  const subLinks = activeSection ? HEADER_LINKS[activeSection] : [];

  let activeSubLink = subLinks.find((link) => pathname === link.path);
  if (!activeSubLink) {
    if (pathname.startsWith("/admin/organizations/")) {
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
    if (pathname.startsWith("/admin/roles-permissions/edit/")) {
      activeSubLink = {
        title: "Edit Role",
        description: "Update role information and its assigned permissions.",
        path: `/admin/roles-permissions/edit/${params.id}`,
        actions: [],
      };
    }
    if (pathname.startsWith("/admin/roles-permissions/create")) {
      activeSubLink = {
        title: "Create Role",
        description:
          "Create a role and assign permissions from the live backend permission catalog.",
        path: `/admin/roles-permissions/create`,
        actions: [],
      };
    }
  }

  const handleHeaderAction = async (action) => {
    switch (action) {
      case "create":
        router.push("/admin/organizations/create");
        break;
      case "export":
        await handleExport();
        break;
      case "refresh":
        window.location.reload();
        break;
      case "filter":
        console.log("Open filter panel");
        break;
      case "review":
        console.log("Open request review");
        break;
      case "assign-plan":
        console.log("Open assign subscription plan");
        break;
      case "manage-limits":
        console.log("Open usage limits management");
        break;
      case "invite":
        router.push("/admin/users/invitations/create");
        break;
      case "create-role":
        router.push("/admin/roles-permissions/create");
        break;
      case "create-permission":
        router.push("/admin/roles-permissions/permissions/create");
        break;
      case "create-policy":
        router.push("/admin/roles-permissions/access-policies/create");
        break;
      case "assign-role":
        console.log("Open role assignment");
        break;
      case "save":
        console.log("Save settings");
        break;
      case "configure":
        console.log("Open configuration");
        break;
      case "add-language":
        console.log("Open add language dialog");
        break;
      case "mark-read":
        console.log("Mark all notifications as read");
        break;
      default:
        console.warn(`No handler defined for action: ${action.key}`);
    }
  };

  return {
    pathname,
    activeSection,
    subLinks,
    activeSubLink,

    title: activeSubLink?.title || "Admin",
    description: activeSubLink?.description || "",
    actions: activeSubLink?.actions || [],

    isActive: (path) => pathname === path || pathname.startsWith(`${path}/`),
    handleHeaderAction,
  };
};
