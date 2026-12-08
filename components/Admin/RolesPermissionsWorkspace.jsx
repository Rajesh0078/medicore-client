"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Shield02Icon,
  UserGroupIcon,
  Layers01Icon,
  Search01Icon,
  MoreHorizontalIcon,
  Building03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Calendar03Icon,
  LockKeyIcon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

const valueOf = (item, ...keys) => {
  for (const key of keys) {
    const value = key.split(".").reduce((current, part) => current?.[part], item);
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return null;
};

const dateLabel = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
};

const roleScope = (role) => role.system_generated || role.organization_id == null ? "Platform" : "Organization";
const initials = (name) => String(name || "R").trim().slice(0, 1).toUpperCase();

const MODULES = [
  { name: "Dashboard", actions: ["view"] },
  { name: "Organizations", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Facilities", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Departments", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Staff & Users", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Work Orders", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Inventory", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Assets", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Pharmacy", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Laboratory", actions: ["view", "create", "edit", "delete", "export", "manage"] },
  { name: "Reports & Analytics", actions: ["view", "export"] },
  { name: "Settings", actions: ["view", "edit", "manage"] },
];

const DEMO_USERS = [
  { name: "Ananya Reddy", email: "ananya.reddy@sunrisehealth.in", facility: "Sunrise Multispeciality Hospital", status: "Active" },
  { name: "Kiran Kumar", email: "kiran.kumar@sunrisehealth.in", facility: "Sunrise City Clinic", status: "Active" },
  { name: "Meera Sharma", email: "meera.sharma@sunrisehealth.in", facility: "Sunrise Multispeciality Hospital", status: "Active" },
  { name: "Arjun Rao", email: "arjun.rao@sunrisehealth.in", facility: "Sunrise Diagnostic Centre", status: "Invited" },
];

const DEMO_ACTIVITY = [
  { action: "Permissions updated", detail: "Updated Inventory and Work Orders access", actor: "Rajesh Kumar", time: "25 Nov 2026, 10:24 AM" },
  { action: "Role assigned", detail: "Assigned Facility Admin to Ananya Reddy", actor: "Priya Nair", time: "24 Nov 2026, 04:18 PM" },
  { action: "Role created", detail: "Created Facility Admin role", actor: "Rajesh Kumar", time: "20 Nov 2026, 11:02 AM" },
];

function Metric({ label, value, note, icon: Icon, tone = "text-emerald-700 bg-emerald-50" }) {
  return <div className="flex min-w-0 items-center gap-3 rounded-[6px] border border-header-muted bg-white px-3 py-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] ${tone}`}><HugeiconsIcon icon={Icon} size={19} /></span><div className="min-w-0"><p className="text-[10px] font-medium text-slate-500">{label}</p><p className="mt-0.5 truncate text-lg font-semibold leading-5 text-slate-900 tabular-nums">{value}</p>{note && <p className="mt-0.5 truncate text-[9px] text-slate-500">{note}</p>}</div></div>;
}

function EmptyTab({ title, description }) {
  return <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-[6px] bg-slate-100 text-slate-500"><HugeiconsIcon icon={LockKeyIcon} size={23} /></span><h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3><p className="mt-1 max-w-md text-xs leading-5 text-slate-500">{description}</p></div>;
}

export default function RolesPermissionsWorkspace({ roles = [], loadError = null, demoMode = false }) {
  const [activeTab, setActiveTab] = useState("roles");
  const [detailTab, setDetailTab] = useState("permissions");
  const [selectedId, setSelectedId] = useState(roles.find((role) => role.name === "Facility Admin")?.id ?? roles[0]?.id ?? null);
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState("all");
  const [menuRoleId, setMenuRoleId] = useState(null);\n  const [permissionState, setPermissionState] = useState({});

  const normalizedRoles = useMemo(() => roles.map((role) => ({
    ...role,
    _scope: roleScope(role),
    _name: role.name || "Unnamed role",
    _description: role.description || "No description provided.",
  })), [roles]);

  const filteredRoles = useMemo(() => normalizedRoles.filter((role) => {
    const query = search.trim().toLowerCase();
    const matchesQuery = !query || [role._name, role._description, String(role.id)].some((value) => String(value).toLowerCase().includes(query));
    return matchesQuery && (scope === "all" || role._scope.toLowerCase() === scope);
  }), [normalizedRoles, search, scope]);

  const selectedRole = normalizedRoles.find((role) => String(role.id) === String(selectedId)) || filteredRoles[0] || normalizedRoles[0] || null;
  const activeCount = normalizedRoles.filter((role) => role.is_active).length;
  const platformCount = normalizedRoles.filter((role) => role._scope === "Platform").length;
  const organizationCount = normalizedRoles.filter((role) => role._scope === "Organization").length;
  const assignedUserCount = selectedRole ? valueOf(selectedRole, "assigned_users_count", "user_count", "users_count") : null;
  const permissionCount = selectedRole ? (selectedRole.permission_count ?? (Array.isArray(selectedRole.permissions) ? selectedRole.permissions.length : valueOf(selectedRole, "permission_count"))) : null;

  const tabs = [
    { id: "roles", label: "Roles", icon: UserGroupIcon },
    { id: "permission-sets", label: "Permission Sets", icon: Layers01Icon },
    { id: "assignments", label: "Role Assignments", icon: Shield02Icon },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 pb-8">
      <section className="flex flex-col justify-between gap-3 rounded-[6px] border border-header-muted bg-white px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-800"><HugeiconsIcon icon={Shield02Icon} size={25} /></span>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Access governance</p><h2 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">Roles &amp; Permissions</h2><p className="mt-0.5 text-xs text-slate-600">Define access roles and manage authorization across the MediCore platform.</p></div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2"><button type="button" disabled className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-400" title="Role import is not available yet">Import</button><Link href="/admin/roles-permissions/create" className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-primary-light px-3.5 text-xs font-semibold text-white hover:opacity-90"><span className="text-base leading-none">+</span>Create Role</Link></div>
      </section>

      <nav className="flex flex-wrap gap-1 border-b border-header-muted bg-white px-2 pt-1" aria-label="Role management sections">
        {tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`inline-flex h-10 items-center gap-2 border-b-2 px-4 text-xs font-semibold transition-colors ${activeTab === tab.id ? "border-emerald-600 bg-emerald-50/70 text-emerald-800" : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}><HugeiconsIcon icon={tab.icon} size={17} />{tab.label}</button>)}
      </nav>

      {demoMode && <div className="flex items-center gap-2 rounded-[6px] border border-blue-200 bg-blue-50 px-3 py-2 text-[10px] text-blue-800"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Demo data preview · Sample roles, assignments, and permission grants for UI review only. No changes are saved.</div>}

      {activeTab === "roles" ? (
        <div className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(330px,0.78fr)_minmax(0,1.35fr)]">
          <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <div className="flex items-center justify-between border-b border-header-muted px-4 py-3"><div><h3 className="text-sm font-semibold text-slate-900">Roles <span className="ml-1 text-slate-500">({normalizedRoles.length})</span></h3><p className="mt-0.5 text-[10px] text-slate-500">Select a role to inspect its configuration</p></div><span className="rounded-[5px] bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">{filteredRoles.length} shown</span></div>
            <div className="flex flex-col gap-2 border-b border-header-muted p-3 sm:flex-row">
              <label className="relative min-w-0 flex-1"><HugeiconsIcon icon={Search01Icon} size={17} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search roles..." className="h-9 w-full rounded-[6px] border border-header-muted bg-white pl-8 pr-2 text-xs text-slate-800 outline-none focus:border-primary-light" /></label>
              <select aria-label="Filter by scope" value={scope} onChange={(event) => setScope(event.target.value)} className="h-9 rounded-[6px] border border-header-muted bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-primary-light"><option value="all">All scopes</option><option value="platform">Platform</option><option value="organization">Organization</option></select>
            </div>
            <div className="max-h-[660px] divide-y divide-slate-100 overflow-y-auto">
              {filteredRoles.map((role) => {
                const selected = String(selectedRole?.id) === String(role.id);
                return <div key={role.id} className={`group relative flex w-full items-center gap-2.5 px-3 py-3 text-left transition-colors ${selected ? "bg-emerald-50/80" : "hover:bg-slate-50"}`}>
                  {selected && <span className="absolute inset-y-0 left-0 w-[3px] bg-emerald-600" />}
                  <button type="button" onClick={() => { setSelectedId(role.id); setDetailTab("permissions"); }} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border text-xs font-bold ${selected ? "border-emerald-200 bg-white text-emerald-800" : "border-slate-200 bg-slate-50 text-slate-600"}`}>{initials(role._name)}</span>
                    <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-1.5"><span className="truncate text-xs font-semibold text-slate-900">{role._name}</span><span className={`rounded-[4px] px-1.5 py-0.5 text-[9px] font-semibold ${role._scope === "Platform" ? "bg-violet-50 text-violet-700" : "bg-sky-50 text-sky-700"}`}>{role._scope}</span></span><span className="mt-1 block truncate text-[10px] text-slate-500">{role._description}</span></span>
                  </button>
                  <div className="relative flex shrink-0 items-center gap-2"><span className={`rounded-[4px] px-1.5 py-1 text-[9px] font-semibold ${role.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{role.is_active ? "Active" : "Inactive"}</span><button type="button" aria-label={`More actions for ${role._name}`} onClick={() => setMenuRoleId((current) => current === role.id ? null : role.id)} className="flex h-7 w-7 items-center justify-center rounded-[5px] text-slate-500 hover:bg-slate-200"><HugeiconsIcon icon={MoreHorizontalIcon} size={18} /></button>{menuRoleId === role.id && <div className="absolute right-0 top-8 z-20 w-36 rounded-[6px] border border-header-muted bg-white p-1"><button type="button" onClick={() => { setSelectedId(role.id); setMenuRoleId(null); }} className="w-full rounded-[4px] px-2 py-2 text-left text-[11px] text-slate-700 hover:bg-slate-50">View details</button><button type="button" disabled className="w-full rounded-[4px] px-2 py-2 text-left text-[11px] text-slate-400" title="Role editing API is not implemented">Edit role</button></div>}</div>
                </div>;
              })}
              {filteredRoles.length === 0 && <div className="px-4 py-12 text-center text-xs text-slate-500">{loadError ? "Role records are unavailable." : "No roles match the current search and scope."}</div>}
            </div>
            <div className="flex items-center justify-between border-t border-header-muted px-3 py-2.5 text-[10px] text-slate-500"><span>Showing {filteredRoles.length} of {normalizedRoles.length} roles</span><span>{demoMode ? "Demo records" : "API records"}</span></div>
          </section>

          <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
            {selectedRole ? <>
              <div className="flex flex-col justify-between gap-3 border-b border-header-muted px-4 py-4 sm:flex-row sm:items-start">
                <div className="flex min-w-0 items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-800"><HugeiconsIcon icon={Building03Icon} size={24} /></span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-semibold text-slate-900">{selectedRole._name}</h3><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${selectedRole._scope === "Platform" ? "bg-violet-50 text-violet-700" : "bg-sky-50 text-sky-700"}`}>{selectedRole._scope} scope</span><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${selectedRole.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{selectedRole.is_active ? "Active" : "Inactive"}</span></div><p className="mt-1 text-xs text-slate-600">{selectedRole._description}</p><p className="mt-1 text-[10px] text-slate-400">Role ID: {selectedRole.id}</p></div></div>
                <button type="button" disabled title="Role update endpoint is not implemented yet" className="inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-[6px] border border-header-muted px-3 text-[11px] font-semibold text-slate-400"><span>✎</span>Edit Role</button>
              </div>
              <div className="grid grid-cols-2 gap-2 border-b border-header-muted bg-slate-50/60 p-3 sm:grid-cols-4">
                <Metric label="Assigned users" value={assignedUserCount ?? "—"} note="Sample assignments" icon={UserGroupIcon} tone="bg-sky-50 text-sky-700" />
                <Metric label="Permissions" value={permissionCount ?? "—"} note="Sample grants" icon={Layers01Icon} tone="bg-violet-50 text-violet-700" />
                <Metric label="Role scope" value={selectedRole._scope} note={selectedRole.organization_id == null ? "Global role" : `Organization #${selectedRole.organization_id}`} icon={Shield02Icon} tone="bg-emerald-50 text-emerald-700" />
                <Metric label="Last updated" value={dateLabel(selectedRole.updated_at).split(",")[0]} note={dateLabel(selectedRole.updated_at).includes(",") ? dateLabel(selectedRole.updated_at).split(",").slice(1).join(",") : "Timestamp unavailable"} icon={Calendar03Icon} tone="bg-amber-50 text-amber-700" />
              </div>
              <div className="flex flex-wrap gap-1 border-b border-header-muted px-2 pt-1">
                {[["permissions", "Permissions", Shield02Icon], ["assigned-users", "Assigned Users", UserGroupIcon], ["details", "Role Details", CheckmarkCircle02Icon], ["activity", "Activity Logs", Clock01Icon]].map(([id, label, Icon]) => <button key={id} type="button" onClick={() => setDetailTab(id)} className={`inline-flex h-10 items-center gap-2 border-b-2 px-3 text-[11px] font-semibold ${detailTab === id ? "border-emerald-600 bg-emerald-50/70 text-emerald-800" : "border-transparent text-slate-600 hover:bg-slate-50"}`}><HugeiconsIcon icon={Icon} size={16} />{label}</button>)}
              </div>
              {detailTab === "permissions" && <div className="p-3 sm:p-4"><div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h4 className="text-sm font-semibold text-slate-900">Module permissions</h4><p className="mt-1 text-[10px] text-slate-500">Configure what this role can do within each module.</p></div><div className="flex gap-2"><button type="button" onClick={() => setPermissionState({})} className="h-8 rounded-[6px] border border-header-muted px-2.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-50">Reset demo</button><button type="button" onClick={() => setPermissionState({ all: true })} className="h-8 rounded-[6px] border border-header-muted px-2.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-50">Select all</button></div></div><div className="overflow-x-auto rounded-[6px] border border-header-muted"><table className="w-full min-w-[690px] border-collapse text-left"><thead className="bg-slate-50"><tr><th className="w-9 px-2 py-2"><input type="checkbox" aria-label="Select all modules" checked={Boolean(permissionState.all)} onChange={(e) => setPermissionState(e.target.checked ? { all: true } : {})} /></th><th className="min-w-40 px-2 py-2 text-[10px] font-semibold text-slate-700">Module</th>{["View","Create","Edit","Delete","Export","Manage"].map((action) => <th key={action} className="px-2 py-2 text-center text-[10px] font-semibold text-slate-700">{action}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{MODULES.map((module, index) => <tr key={module.name} className="hover:bg-slate-50/70"><td className="px-2 py-2"><input type="checkbox" aria-label={`Select ${module.name}`} defaultChecked={index < 8} /></td><td className="px-2 py-2"><span className="text-[11px] font-medium text-slate-800">{module.name}</span></td>{["view","create","edit","delete","export","manage"].map((action) => { const allowed = module.actions.includes(action); const key = `${module.name}:${action}`; const checked = permissionState.all ? allowed : permissionState[key] ?? (allowed && (action === "view" || (selectedRole?.id === 3 && ["create","edit"].includes(action)) || (selectedRole?.id === 1 && action !== "delete"))); return <td key={action} className="px-2 py-2 text-center"><input type="checkbox" aria-label={`${action} permission for ${module.name}`} disabled={!allowed} checked={Boolean(checked)} onChange={(e) => setPermissionState((current) => ({ ...current, [key]: e.target.checked }))} className="h-4 w-4 accent-emerald-600 disabled:opacity-20" /></td>; })}</tr>)}</tbody></table></div><p className="mt-2 text-[9px] text-slate-400">Illustrative permission matrix. Checkbox changes are local to this preview and are not persisted.</p></div>}
              {detailTab === "assigned-users" && <div className="p-4"><div className="mb-3 flex items-center justify-between"><div><h4 className="text-sm font-semibold text-slate-900">Assigned users</h4><p className="mt-1 text-[10px] text-slate-500">People currently assigned to this role in the sample workspace.</p></div><span className="rounded-[5px] bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">{assignedUserCount ?? 4} sample assignments</span></div><div className="overflow-x-auto rounded-[6px] border border-header-muted"><table className="w-full min-w-[520px] text-left"><thead className="bg-slate-50"><tr>{["User","Facility","Status"].map((x)=><th key={x} className="px-3 py-2 text-[10px] font-semibold text-slate-700">{x}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{DEMO_USERS.map((user)=><tr key={user.email}><td className="px-3 py-2"><p className="text-[11px] font-semibold text-slate-800">{user.name}</p><p className="text-[10px] text-slate-500">{user.email}</p></td><td className="px-3 py-2 text-[10px] text-slate-600">{user.facility}</td><td className="px-3 py-2"><span className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold ${user.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{user.status}</span></td></tr>)}</tbody></table></div><p className="mt-2 text-[9px] text-slate-400">Sample users for layout preview only.</p></div>}
              {detailTab === "details" && <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2"><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Role identity</p><p className="mt-2 text-xs font-semibold text-slate-800">{selectedRole._name}</p><p className="mt-1 text-[10px] text-slate-500">ID: {selectedRole.id}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Description</p><p className="mt-2 text-xs text-slate-700">{selectedRole._description}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Scope</p><p className="mt-2 text-xs font-semibold text-slate-800">{selectedRole._scope}</p><p className="mt-1 text-[10px] text-slate-500">{selectedRole.organization_id == null ? "Global platform role" : `Organization ID: ${selectedRole.organization_id}`}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Lifecycle</p><p className="mt-2 text-xs text-slate-700">Created: {dateLabel(selectedRole.created_at)}</p><p className="mt-1 text-xs text-slate-700">Updated: {dateLabel(selectedRole.updated_at)}</p></div></div>}
              {detailTab === "activity" && <div className="space-y-3 p-4"><div><h4 className="text-sm font-semibold text-slate-900">Role activity</h4><p className="mt-1 text-[10px] text-slate-500">Recent changes associated with this role.</p></div>{DEMO_ACTIVITY.map((item,index)=><div key={item.action+item.time} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0"><span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600"><HugeiconsIcon icon={index === 0 ? Shield02Icon : index === 1 ? UserGroupIcon : Layers01Icon} size={16}/></span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold text-slate-800">{item.action}</p><p className="mt-0.5 text-[10px] text-slate-600">{item.detail}</p><p className="mt-1 text-[9px] text-slate-400">{item.actor} · {item.time}</p></div></div>)}<p className="text-[9px] text-slate-400">Illustrative activity entries. Not connected to the audit log API.</p></div>}
            </> : <EmptyTab title="Select a role" description="Choose a role from the directory to inspect its scope and available configuration." />}
          </section>
        </div>
      ) : activeTab === "permission-sets" ? <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">{[{name:"Clinical Operations",desc:"Common permissions for clinical departments and care teams.",count:32,modules:"Patients, appointments, departments"},{name:"Facility Operations",desc:"Operational access for facility administrators and coordinators.",count:46,modules:"Facilities, assets, work orders"},{name:"Read-only Audit",desc:"View and export access for compliance and audit users.",count:18,modules:"Reports, audit logs, documents"}].map((set)=><section key={set.name} className="rounded-[6px] border border-header-muted bg-white p-4"><div className="flex items-center justify-between"><span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-violet-50 text-violet-700"><HugeiconsIcon icon={Layers01Icon} size={19}/></span><span className="text-[10px] font-semibold text-slate-500">{set.count} permissions</span></div><h3 className="mt-3 text-sm font-semibold text-slate-900">{set.name}</h3><p className="mt-1 min-h-9 text-[11px] leading-4 text-slate-600">{set.desc}</p><p className="mt-3 border-t border-slate-100 pt-2 text-[10px] text-slate-500">{set.modules}</p><span className="mt-3 inline-flex rounded-[5px] bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-700">Demo permission set</span></section>)}</div> : <section className="overflow-x-auto rounded-[6px] border border-header-muted bg-white"><div className="border-b border-header-muted px-4 py-3"><h3 className="text-sm font-semibold text-slate-900">Role assignments</h3><p className="mt-1 text-[10px] text-slate-500">Sample role-to-user assignments across the organization.</p></div><table className="w-full min-w-[650px] text-left"><thead className="bg-slate-50"><tr>{["User","Email","Role","Facility","Status"].map((x)=><th key={x} className="px-3 py-2.5 text-[10px] font-semibold text-slate-700">{x}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{DEMO_USERS.map((user,index)=><tr key={user.email}><td className="px-3 py-3 text-[11px] font-semibold text-slate-800">{user.name}</td><td className="px-3 py-3 text-[10px] text-slate-600">{user.email}</td><td className="px-3 py-3 text-[10px] text-slate-700">{["Facility Admin","Doctor","Nurse","Lab Technician"][index]}</td><td className="px-3 py-3 text-[10px] text-slate-600">{user.facility}</td><td className="px-3 py-3 text-[10px] text-emerald-700">{user.status}</td></tr>)}</tbody></table><p className="px-3 py-2 text-[9px] text-slate-400">Sample assignment records for UI preview only.</p></section>}

      <div className="flex items-start gap-2 rounded-[6px] border border-slate-200 bg-slate-50 px-3 py-2.5"><span className="mt-0.5 text-slate-500"><HugeiconsIcon icon={LockKeyIcon} size={15} /></span><p className="text-[10px] leading-4 text-slate-500">Demo mode is enabled. All role, permission, user assignment, and activity information on this screen is illustrative and stored only in the page preview. API integration will replace this sample data in a later phase.</p></div>
    </main>
  );
}
