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

function Metric({ label, value, note, icon: Icon, tone = "text-emerald-700 bg-emerald-50" }) {
  return <div className="flex min-w-0 items-center gap-3 rounded-[6px] border border-header-muted bg-white px-3 py-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] ${tone}`}><HugeiconsIcon icon={Icon} size={19} /></span><div className="min-w-0"><p className="text-[10px] font-medium text-slate-500">{label}</p><p className="mt-0.5 truncate text-lg font-semibold leading-5 text-slate-900 tabular-nums">{value}</p>{note && <p className="mt-0.5 truncate text-[9px] text-slate-500">{note}</p>}</div></div>;
}

function EmptyTab({ title, description }) {
  return <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-[6px] bg-slate-100 text-slate-500"><HugeiconsIcon icon={LockKeyIcon} size={23} /></span><h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3><p className="mt-1 max-w-md text-xs leading-5 text-slate-500">{description}</p></div>;
}

export default function RolesPermissionsWorkspace({ roles = [], loadError = null }) {
  const [activeTab, setActiveTab] = useState("roles");
  const [detailTab, setDetailTab] = useState("permissions");
  const [selectedId, setSelectedId] = useState(roles[0]?.id ?? null);
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState("all");
  const [menuRoleId, setMenuRoleId] = useState(null);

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
  const permissionCount = selectedRole ? (Array.isArray(selectedRole.permissions) ? selectedRole.permissions.length : valueOf(selectedRole, "permission_count")) : null;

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

      {loadError && <div role="alert" className="rounded-[6px] border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">Roles could not be loaded: {loadError}</div>}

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
            <div className="flex items-center justify-between border-t border-header-muted px-3 py-2.5 text-[10px] text-slate-500"><span>Showing {filteredRoles.length} of {normalizedRoles.length} roles</span><span>API records</span></div>
          </section>

          <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
            {selectedRole ? <>
              <div className="flex flex-col justify-between gap-3 border-b border-header-muted px-4 py-4 sm:flex-row sm:items-start">
                <div className="flex min-w-0 items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-800"><HugeiconsIcon icon={Building03Icon} size={24} /></span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-semibold text-slate-900">{selectedRole._name}</h3><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${selectedRole._scope === "Platform" ? "bg-violet-50 text-violet-700" : "bg-sky-50 text-sky-700"}`}>{selectedRole._scope} scope</span><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${selectedRole.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{selectedRole.is_active ? "Active" : "Inactive"}</span></div><p className="mt-1 text-xs text-slate-600">{selectedRole._description}</p><p className="mt-1 text-[10px] text-slate-400">Role ID: {selectedRole.id}</p></div></div>
                <button type="button" disabled title="Role update endpoint is not implemented yet" className="inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-[6px] border border-header-muted px-3 text-[11px] font-semibold text-slate-400"><span>✎</span>Edit Role</button>
              </div>
              <div className="grid grid-cols-2 gap-2 border-b border-header-muted bg-slate-50/60 p-3 sm:grid-cols-4">
                <Metric label="Assigned users" value={assignedUserCount ?? "—"} note={assignedUserCount == null ? "Not returned by API" : "Current assignments"} icon={UserGroupIcon} tone="bg-sky-50 text-sky-700" />
                <Metric label="Permissions" value={permissionCount ?? "—"} note={permissionCount == null ? "Not returned by API" : "Linked permissions"} icon={Layers01Icon} tone="bg-violet-50 text-violet-700" />
                <Metric label="Role scope" value={selectedRole._scope} note={selectedRole.organization_id == null ? "Global role" : `Organization #${selectedRole.organization_id}`} icon={Shield02Icon} tone="bg-emerald-50 text-emerald-700" />
                <Metric label="Last updated" value={dateLabel(selectedRole.updated_at).split(",")[0]} note={dateLabel(selectedRole.updated_at).includes(",") ? dateLabel(selectedRole.updated_at).split(",").slice(1).join(",") : "Timestamp unavailable"} icon={Calendar03Icon} tone="bg-amber-50 text-amber-700" />
              </div>
              <div className="flex flex-wrap gap-1 border-b border-header-muted px-2 pt-1">
                {[["permissions", "Permissions", Shield02Icon], ["assigned-users", "Assigned Users", UserGroupIcon], ["details", "Role Details", CheckmarkCircle02Icon], ["activity", "Activity Logs", Clock01Icon]].map(([id, label, Icon]) => <button key={id} type="button" onClick={() => setDetailTab(id)} className={`inline-flex h-10 items-center gap-2 border-b-2 px-3 text-[11px] font-semibold ${detailTab === id ? "border-emerald-600 bg-emerald-50/70 text-emerald-800" : "border-transparent text-slate-600 hover:bg-slate-50"}`}><HugeiconsIcon icon={Icon} size={16} />{label}</button>)}
              </div>
              {detailTab === "permissions" && <div className="p-4"><div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h4 className="text-sm font-semibold text-slate-900">Module permissions</h4><p className="mt-1 text-[10px] text-slate-500">Permission grants linked to this role.</p></div><span className="rounded-[5px] border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[10px] font-medium text-amber-800">Permission assignment API not available</span></div><div className="rounded-[6px] border border-dashed border-slate-300 bg-slate-50/70 px-5 py-10 text-center"><span className="mx-auto flex h-10 w-10 items-center justify-center rounded-[6px] bg-white text-slate-500"><HugeiconsIcon icon={LockKeyIcon} size={20} /></span><p className="mt-3 text-xs font-semibold text-slate-800">Permission matrix is not connected yet</p><p className="mx-auto mt-1 max-w-lg text-[11px] leading-5 text-slate-500">The current roles API returns role identity, scope, status, and timestamps, but does not expose the permission catalog or role-permission assignments. This view will display the real module-level grants when those endpoints are available.</p></div></div>}
              {detailTab === "assigned-users" && <EmptyTab title="Role assignment data is not available" description="The current roles endpoint does not return users assigned to this role. Assigned-user counts and membership records are intentionally not estimated." />}
              {detailTab === "details" && <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2"><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Role identity</p><p className="mt-2 text-xs font-semibold text-slate-800">{selectedRole._name}</p><p className="mt-1 text-[10px] text-slate-500">ID: {selectedRole.id}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Description</p><p className="mt-2 text-xs text-slate-700">{selectedRole._description}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Scope</p><p className="mt-2 text-xs font-semibold text-slate-800">{selectedRole._scope}</p><p className="mt-1 text-[10px] text-slate-500">{selectedRole.organization_id == null ? "Global platform role" : `Organization ID: ${selectedRole.organization_id}`}</p></div><div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Lifecycle</p><p className="mt-2 text-xs text-slate-700">Created: {dateLabel(selectedRole.created_at)}</p><p className="mt-1 text-xs text-slate-700">Updated: {dateLabel(selectedRole.updated_at)}</p></div></div>}
              {detailTab === "activity" && <EmptyTab title="Role activity is not available" description="There is no role-specific activity endpoint in the current API. No audit events are fabricated for this panel." />}
            </> : <EmptyTab title="Select a role" description="Choose a role from the directory to inspect its scope and available configuration." />}
          </section>
        </div>
      ) : activeTab === "permission-sets" ? <EmptyTab title="Permission sets are not configured" description="The current backend exposes role records but does not provide a permission-set catalog or management endpoints." /> : <EmptyTab title="Role assignments are not connected" description="User-to-role assignment records are not currently exposed through the platform API." />}

      <div className="flex items-start gap-2 rounded-[6px] border border-slate-200 bg-slate-50 px-3 py-2.5"><span className="mt-0.5 text-slate-500"><HugeiconsIcon icon={LockKeyIcon} size={15} /></span><p className="text-[10px] leading-4 text-slate-500">This workspace reflects fields currently returned by the roles API. Permission grants, assigned-user totals, and activity remain unavailable until their corresponding backend endpoints are implemented.</p></div>
    </main>
  );
}
