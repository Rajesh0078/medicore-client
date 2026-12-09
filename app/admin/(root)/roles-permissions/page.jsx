import RolesPermissionsWorkspace from "@/components/Admin/RolesPermissionsWorkspace";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const demoRoles = [
  { id: 1, name: "Platform Admin", description: "Full access to platform configuration, organizations, and governance.", system_generated: true, is_active: true, assigned_users_count: 3, permissions: Array(86).fill(true), created_at: "2026-01-12T09:00:00Z", updated_at: "2026-11-25T10:24:00Z" },
  { id: 2, name: "Organization Admin", description: "Manage organization profile, facilities, users, and settings.", organization_id: 101, is_active: true, assigned_users_count: 8, permissions: Array(72).fill(true), created_at: "2026-01-18T09:00:00Z", updated_at: "2026-11-24T12:10:00Z" },
  { id: 3, name: "Facility Admin", description: "Manage a specific facility's operations and users.", organization_id: 101, is_active: true, assigned_users_count: 24, permissions: Array(86).fill(true), created_at: "2026-02-02T09:00:00Z", updated_at: "2026-11-25T10:24:00Z" },
  { id: 4, name: "Doctor", description: "Access clinical workflows and assigned facility resources.", organization_id: 101, is_active: true, assigned_users_count: 56, permissions: Array(48).fill(true), created_at: "2026-02-04T09:00:00Z", updated_at: "2026-11-20T08:30:00Z" },
  { id: 5, name: "Nurse", description: "Manage nursing tasks, assigned resources, and clinical support.", organization_id: 101, is_active: true, assigned_users_count: 72, permissions: Array(42).fill(true), created_at: "2026-02-05T09:00:00Z", updated_at: "2026-11-19T11:45:00Z" },
  { id: 6, name: "Receptionist", description: "Manage front desk operations and appointment coordination.", organization_id: 101, is_active: true, assigned_users_count: 18, permissions: Array(28).fill(true), created_at: "2026-02-06T09:00:00Z", updated_at: "2026-11-18T14:15:00Z" },
  { id: 7, name: "Lab Technician", description: "Manage laboratory operations, samples, and diagnostic workflows.", organization_id: 101, is_active: true, assigned_users_count: 12, permissions: Array(34).fill(true), created_at: "2026-02-08T09:00:00Z", updated_at: "2026-11-17T09:20:00Z" },
  { id: 8, name: "Pharmacist", description: "Manage pharmacy inventory and dispensing operations.", organization_id: 101, is_active: true, assigned_users_count: 10, permissions: Array(31).fill(true), created_at: "2026-02-10T09:00:00Z", updated_at: "2026-11-16T16:00:00Z" },
  { id: 9, name: "Inventory Manager", description: "Oversee stock levels, procurement, and inventory transfers.", organization_id: 101, is_active: true, assigned_users_count: 7, permissions: Array(38).fill(true), created_at: "2026-02-12T09:00:00Z", updated_at: "2026-11-15T10:10:00Z" },
  { id: 10, name: "Department Head", description: "Coordinate department teams, resources, and operational performance.", organization_id: 101, is_active: true, assigned_users_count: 9, permissions: Array(44).fill(true), created_at: "2026-02-14T09:00:00Z", updated_at: "2026-11-14T13:40:00Z" },
  { id: 11, name: "Auditor", description: "Read-only access to compliance records and audit evidence.", organization_id: 101, is_active: true, assigned_users_count: 4, permissions: Array(19).fill(true), created_at: "2026-02-16T09:00:00Z", updated_at: "2026-11-13T15:00:00Z" },
  { id: 12, name: "Staff Member", description: "Access assigned workplace tools and personal work information.", organization_id: 101, is_active: false, assigned_users_count: 31, permissions: Array(16).fill(true), created_at: "2026-02-18T09:00:00Z", updated_at: "2026-11-12T10:00:00Z" },
];

const getRoles = async () => {
  const roles = await apiFetch(apiRoutes["get-roles"], {
    method: 'GET'
  })
  return roles?.data || [];
}

const getPermissions = async () => {
  const permissions = await apiFetch(apiRoutes["get-permissions"], {
    method: 'GET'
  })
  return permissions?.data || [];
}

export default async function RolesPermissionsPage() {
  const [permissions, roles] = await Promise.all([getPermissions(), getRoles()]);
  return <RolesPermissionsWorkspace roles={roles} allPermissions={permissions} />;
}
