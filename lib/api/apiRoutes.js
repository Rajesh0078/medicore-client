// Keep endpoint paths in one place. These paths mirror the FastAPI v1 routers.
export const apiRoutes = {
  // Authentication
  "login": "/auth/login",
  "get-login-activity": "/auth/login-activity",

  // Organizations
  "get-organizations": "/organizations/",
  "get-organization-by-code": (code) => `/organizations/${encodeURIComponent(code)}`,
  "update-organization": (code) => `/organizations/${encodeURIComponent(code)}`,
  "create-organization": "/organizations/",
  "setup-organization": "/organizations/setup",

  // Subscription plans
  "get-subscription-plans": "/subscription-plans/",
  "create-subscription-plan": "/subscription-plans/",

  // Roles and permissions
  "get-roles": "/roles/",
  "create-role": "/roles/",
  "update-role": "/roles/",
  "delete-role": (id) => `/roles/${encodeURIComponent(id)}`,

  // Audit logs
  "get-audit-logs": "/audit-logs/",
};
