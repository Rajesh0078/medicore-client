import {
  Add,
  ArrowUpToLineFreeIcons,
  FilterFreeIcons,
  Refresh,
} from "@hugeicons/core-free-icons";

const createLink = (
  name,
  path,
  title,
  description,
  actions = [],
  notSubLink,
) => ({
  name,
  path,
  title,
  description,
  actions: actions.map((action) => ({
    ...action,
    type: action.type || "outlined",
  })),
  isSubLink: !notSubLink,
});

const OVERVIEW_SUBLINKS = [
  createLink(
    "Dashboard",
    "/admin/overview",
    "Platform Overview",
    "Monitor platform performance, organization growth, users, and overall system activity.",
    [
      { label: "Export Report", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Refresh", key: "refresh", icon: Refresh },
    ],
  ),
  createLink(
    "Platform Analytics",
    "/admin/overview/analytics",
    "Platform Analytics",
    "Analyze platform adoption, organization growth, user engagement, and subscription performance.",
    [
      {
        label: "Export Analytics",
        key: "export",
        icon: ArrowUpToLineFreeIcons,
      },
      { label: "Date Range", key: "date-range" },
    ],
  ),
  createLink(
    "System Health",
    "/admin/overview/system-health",
    "System Health",
    "Monitor application availability, API performance, database health, and infrastructure status.",
    [{ label: "Refresh Status", key: "refresh" }],
  ),
  createLink(
    "Recent Activities",
    "/admin/overview/activities",
    "Recent Activities",
    "Review recent administrative actions, organization updates, user changes, and platform events.",
    [
      {
        label: "Export Activities",
        key: "export",
        icon: ArrowUpToLineFreeIcons,
      },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "Alerts & Notifications",
    "/admin/overview/alerts",
    "Alerts & Notifications",
    "Monitor critical platform alerts, system notifications, and operational issues requiring attention.",
    [
      { label: "Configure Alerts", key: "configure" },
      { label: "Mark All Read", key: "mark-read" },
    ],
  ),
];

const ORG_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/organizations",
    "Organizations",
    "Manage registered organizations, monitor onboarding, and oversee their platform participation.",
    [
      {
        label: "Export",
        key: "export",
        type: "outlined",
        icon: ArrowUpToLineFreeIcons,
      },
      {
        label: "Create Organization",
        key: "create",
        type: "primary",
        icon: Add,
      },
    ],
  ),
  createLink(
    "Onboarding Requests",
    "/admin/organizations/onboard-requests",
    "Organization Onboarding",
    "Review organization registration requests, verify submitted information, and manage approval decisions.",
    [
      { label: "Export Requests", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Review Requests", key: "review" },
    ],
  ),
  createLink(
    "Subscriptions",
    "/admin/organizations/subscriptions",
    "Organization Subscriptions",
    "Manage organization subscriptions, plan assignments, renewals, and subscription statuses.",
    [
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Assign Plan", key: "assign-plan" },
    ],
  ),
  createLink(
    "Usage & Limits",
    "/admin/organizations/usage-limits",
    "Usage & Limits",
    "Track organization resource consumption, subscription quotas, and usage limit violations.",
    [
      { label: "Export Usage", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Manage Limits", key: "manage-limits" },
    ],
  ),
  createLink(
    "Activity",
    "/admin/organizations/activity",
    "Organization Activity",
    "Track organization-level administrative changes, configuration updates, and operational events.",
    [
      { label: "Export Activity", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "Create Organization",
    "/admin/organizations/create",
    "Create Organization",
    "Setup new healthcare organization, choose a subscription plan, create an admin user and review.",
    [],
    true,
  ),
];

const FACILITIES_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/facilities",
    "Facility Overview",
    "Monitor facilities across all registered organizations, including hospitals, clinics, laboratories, and pharmacies.",
    [
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Add Facility", key: "create", icon: Add, type: "primary" },
    ],
  ),
  createLink(
    "All Facilities",
    "/admin/facilities/list",
    "All Facilities",
    "View and manage registered facilities, their organization associations, facility types, and operational status.",
    [
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Add Facility", key: "create", icon: Add, type: "primary" },
    ],
  ),
  createLink(
    "Activity",
    "/admin/facilities/activity",
    "Facility Activity",
    "Review facility registration changes, status updates, and administrative activities.",
    [
      { label: "Export Activity", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
];

const USERS_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/users",
    "User Management",
    "Manage platform users, monitor account activity, and oversee user access across organizations.",
    [
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Add User", key: "create", icon: Add, type: "primary" },
    ],
  ),
  createLink(
    "All Users",
    "/admin/users/list",
    "All Users",
    "View and manage registered users, account information, organization associations, and account status.",
    [
      { label: "Export Users", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Add User", key: "create", icon: Add, type: "primary" },
    ],
  ),
  createLink(
    "Invitations",
    "/admin/users/invitations",
    "User Invitations",
    "Manage pending user invitations, invitation delivery status, and account activation.",
    [
      { label: "Send Invitation", key: "invite" },
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
    ],
  ),
  createLink(
    "Access Requests",
    "/admin/users/access-requests",
    "Access Requests",
    "Review and process requests for platform access, organization membership, and elevated permissions.",
    [{ label: "Export Requests", key: "export", icon: ArrowUpToLineFreeIcons }],
  ),
  createLink(
    "User Access",
    "/admin/users/access",
    "User Access Management",
    "Manage user account access, account restrictions, and access-related administrative controls.",
    [{ label: "Export", key: "export", icon: ArrowUpToLineFreeIcons }],
  ),
  createLink(
    "Activity",
    "/admin/users/activity",
    "User Activity",
    "Monitor user sign-ins, account changes, administrative actions, and security-related activities.",
    [
      { label: "Export Activity", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
];

const ROLES_PERMISSIONS_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/roles-permissions",
    "Roles & Permissions",
    "Manage access control across the platform and organizations using role-based permissions.",
    [{ label: "Create Role", key: "create-role", icon: Add, type: "primary" }],
  ),
  createLink(
    "Platform Roles",
    "/admin/roles-permissions/platform-roles",
    "Platform Roles",
    "Define and manage administrative roles responsible for controlling platform-level access.",
    [{ label: "Create Role", key: "create-role" }],
  ),
  createLink(
    "Organization Roles",
    "/admin/roles-permissions/organization-roles",
    "Organization Roles",
    "Manage organization-level roles and access permissions available to healthcare organization users.",
    [{ label: "Create Role", key: "create-role" }],
  ),
  createLink(
    "Permission Catalog",
    "/admin/roles-permissions/permissions",
    "Permission Catalog",
    "Browse and manage available system permissions, resource access, and supported operations.",
    [{ label: "Create Permission", key: "create-permission" }],
  ),
  createLink(
    "Access Policies",
    "/admin/roles-permissions/access-policies",
    "Access Policies",
    "Configure access policies and authorization rules governing platform and organization resources.",
    [{ label: "Create Policy", key: "create-policy" }],
  ),
  createLink(
    "Role Assignments",
    "/admin/roles-permissions/assignments",
    "Role Assignments",
    "Review and manage role assignments across platform users and organization memberships.",
    [
      { label: "Assign Role", key: "assign-role" },
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
    ],
  ),
];

const PLANS_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/plans",
    "Subscription Plans",
    "Manage subscription offerings, monitor plan distribution, and review platform billing performance.",
    [{ label: "Create Plan", key: "create" }],
  ),
  createLink(
    "All Plans",
    "/admin/plans/list",
    "All Subscription Plans",
    "Create, update, and manage subscription plans available to healthcare organizations.",
    [
      { label: "Create Plan", key: "create" },
      { label: "Export", key: "export", icon: ArrowUpToLineFreeIcons },
    ],
  ),
  createLink(
    "Module Catalog",
    "/admin/plans/modules",
    "Module Catalog",
    "Manage platform modules and define the functional capabilities available for subscription plans.",
    [{ label: "Add Module", key: "create" }],
  ),
  createLink(
    "Plan Features",
    "/admin/plans/features",
    "Plan Features",
    "Configure features, entitlements, and capability limits associated with each subscription plan.",
    [{ label: "Add Feature", key: "create" }],
  ),
  createLink(
    "Pricing & Billing",
    "/admin/plans/pricing",
    "Pricing & Billing",
    "Configure subscription pricing, billing cycles, currencies, and commercial terms.",
    [{ label: "Configure Pricing", key: "configure" }],
  ),
  createLink(
    "Plan Changes",
    "/admin/plans/changes",
    "Plan Changes",
    "Track subscription upgrades, downgrades, plan modifications, and scheduled changes.",
    [
      { label: "Export Changes", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
];

const SETTINGS_SUBLINKS = [
  createLink(
    "General",
    "/admin/settings",
    "General Settings",
    "Manage the core platform settings, preferences, and administrative configurations.",
    [{ label: "Save Changes", key: "save" }],
  ),
  createLink(
    "Platform Configuration",
    "/admin/settings/platform",
    "Platform Configuration",
    "Configure platform-wide defaults, application behavior, and global operational parameters.",
    [{ label: "Save Changes", key: "save" }],
  ),
  createLink(
    "Localization",
    "/admin/settings/localization",
    "Localization Settings",
    "Configure supported languages, regional formats, time zones, currencies, and localization preferences.",
    [
      { label: "Add Language", key: "add-language" },
      { label: "Save Changes", key: "save" },
    ],
  ),
  createLink(
    "Email & Notifications",
    "/admin/settings/notifications",
    "Email & Notifications",
    "Configure email delivery, notification preferences, templates, and communication settings.",
    [
      { label: "Configure Templates", key: "configure" },
      { label: "Save Changes", key: "save" },
    ],
  ),
  createLink(
    "Authentication",
    "/admin/settings/authentication",
    "Authentication Settings",
    "Manage authentication methods, login requirements, session behavior, and identity configuration.",
    [{ label: "Save Changes", key: "save" }],
  ),
  createLink(
    "Security Policies",
    "/admin/settings/security",
    "Security Policies",
    "Configure platform security requirements, password policies, session controls, and security restrictions.",
    [{ label: "Save Changes", key: "save" }],
  ),
  createLink(
    "Integrations",
    "/admin/settings/integrations",
    "Platform Integrations",
    "Manage external service connections, integration credentials, and connected platform services.",
    [{ label: "Add Integration", key: "create" }],
  ),
];

const AUDIT_LOGS_SUBLINKS = [
  createLink(
    "Overview",
    "/admin/audit-logs",
    "Audit & Compliance",
    "Review platform audit activity and monitor administrative operations for accountability and compliance.",
    [
      { label: "Export Logs", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "Activity Logs",
    "/admin/audit-logs/activity",
    "Activity Logs",
    "Review recorded administrative actions, configuration changes, and platform-level operations.",
    [
      { label: "Export Logs", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "Access Logs",
    "/admin/audit-logs/access",
    "Access Logs",
    "Inspect resource access records, authorization decisions, and access-related events.",
    [
      { label: "Export Logs", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "Login Activity",
    "/admin/audit-logs/login-activity",
    "Login Activity",
    "Monitor user authentication events, login history, failed attempts, and session activity.",
    [
      { label: "Export Logs", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
  createLink(
    "System Events",
    "/admin/audit-logs/system-events",
    "System Events",
    "Review system-generated events, background operations, integration events, and application-level changes.",
    [
      { label: "Export Events", key: "export", icon: ArrowUpToLineFreeIcons },
      { label: "Filter", key: "filter", icon: FilterFreeIcons },
    ],
  ),
];

export const HEADER_LINKS = {
  "/admin/overview": OVERVIEW_SUBLINKS,
  "/admin/organizations": ORG_SUBLINKS,
  "/admin/facilities": FACILITIES_SUBLINKS,
  "/admin/users": USERS_SUBLINKS,
  "/admin/roles-permissions": ROLES_PERMISSIONS_SUBLINKS,
  "/admin/plans": PLANS_SUBLINKS,
  "/admin/settings": SETTINGS_SUBLINKS,
  "/admin/audit-logs": AUDIT_LOGS_SUBLINKS,
};
