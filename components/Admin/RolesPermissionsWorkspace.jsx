"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Shield02Icon,
  UserGroupIcon,
  Layers01Icon,
  Search01Icon,
  Edit02Icon,
  Building03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Calendar03Icon,
  LockKeyIcon,
} from "@hugeicons/core-free-icons";
import PageSectionTitle from "./PageSectionTitle";

const prettify = (value = "") =>
  String(value).replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const roleScope = (role) =>
  role.system_generated || role.organization_id == null ? "Platform" : "Organization";

const dateLabel = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
};

function MetricCard({ label, value, note, icon: Icon, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-[6px] border border-header-muted bg-white px-3 py-3">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] ${tones[tone]}`}>
        <HugeiconsIcon icon={Icon} size={19} />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-medium text-slate-500">{label}</p>
        <p className="mt-0.5 truncate text-lg font-semibold leading-5 text-slate-900 tabular-nums">{value}</p>
        {note ? <p className="mt-0.5 truncate text-[9px] text-slate-500">{note}</p> : null}
      </div>
    </div>
  );
}

function EmptyState({ title, description }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-slate-100 text-slate-500">
        <HugeiconsIcon icon={LockKeyIcon} size={21} />
      </span>
      <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-md text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default function RolesPermissionsWorkspace({ roles = [], allPermissions = {}, loadError = null }) {
  const [activeTab, setActiveTab] = useState("roles");
  const [detailTab, setDetailTab] = useState("permissions");
  const [selectedId, setSelectedId] = useState(roles[0]?.id ?? null);
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState("all");

  const modules = useMemo(
    () =>
      Object.entries(allPermissions || {}).map(([name, permissions]) => ({
        name,
        permissions: Array.isArray(permissions) ? permissions : [],
      })),
    [allPermissions],
  );

  const normalizedRoles = useMemo(
    () =>
      roles.map((role) => ({
        ...role,
        _scope: roleScope(role),
        _name: role.name || "Unnamed role",
        _description: role.description || "No description provided.",
      })),
    [roles],
  );

  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return normalizedRoles.filter((role) => {
      const matchesSearch =
        !query ||
        [role._name, role._description, String(role.id)].some((value) =>
          String(value).toLowerCase().includes(query),
        );
      const matchesScope = scope === "all" || role._scope.toLowerCase() === scope;
      return matchesSearch && matchesScope;
    });
  }, [normalizedRoles, search, scope]);

  const selectedRole =
    normalizedRoles.find((role) => String(role.id) === String(selectedId)) ||
    filteredRoles[0] ||
    normalizedRoles[0] ||
    null;

  const grantedByModule = selectedRole?.permissions || {};
  const grantedCount = Object.values(grantedByModule).reduce(
    (count, permissions) => count + (Array.isArray(permissions) ? permissions.length : 0),
    0,
  );
  const enabledModules = Object.values(grantedByModule).filter(
    (permissions) => Array.isArray(permissions) && permissions.length > 0,
  ).length;

  const activeCount = normalizedRoles.filter((role) => role.is_active).length;
  const platformCount = normalizedRoles.filter((role) => role._scope === "Platform").length;
  const organizationCount = normalizedRoles.filter((role) => role._scope === "Organization").length;

  const topTabs = [
    { id: "roles", label: "Roles", icon: UserGroupIcon },
    { id: "permission-sets", label: "Permission Sets", icon: Layers01Icon },
    { id: "assignments", label: "Role Assignments", icon: Shield02Icon },
  ];

  const detailTabs = [
    { id: "permissions", label: "Permissions", icon: Shield02Icon },
    { id: "assigned-users", label: "Assigned Users", icon: UserGroupIcon },
    { id: "details", label: "Role Details", icon: CheckmarkCircle02Icon },
    { id: "activity", label: "Activity Logs", icon: Clock01Icon },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 pb-8">
      <PageSectionTitle />

      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        <MetricCard label="Total roles" value={normalizedRoles.length} note="Roles returned by API" icon={UserGroupIcon} />
        <MetricCard label="Active roles" value={activeCount} note="Currently active" icon={CheckmarkCircle02Icon} tone="emerald" />
        <MetricCard label="Platform roles" value={platformCount} note="Platform-wide scope" icon={Building03Icon} tone="violet" />
        <MetricCard label="Organization roles" value={organizationCount} note="Organization scope" icon={Layers01Icon} tone="amber" />
      </div>

      <nav className="flex flex-wrap gap-1 overflow-hidden rounded-[6px] border border-header-muted bg-white" aria-label="Role management sections">
        {topTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            aria-current={activeTab === tab.id ? "page" : undefined}
            className={`inline-flex h-9 items-center gap-2 border-b-2 px-3 text-xs! font-semibold transition-colors sm:px-4 ${activeTab === tab.id ? "border-blue-600 bg-blue-50/70 text-blue-800" : "border-transparent text-slate-600 hover:bg-slate-50"}`}
          >
            <HugeiconsIcon icon={tab.icon} size={17} />
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === "roles" ? (
        <div className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(320px,0.78fr)_minmax(0,1.35fr)]">
          <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <div className="border-b border-header-muted px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Roles <span className="ml-1 text-slate-500">({normalizedRoles.length})</span></h3>
                  <p className="mt-0.5 text-[10px] text-slate-500">Select a role to inspect its configuration.</p>
                </div>
                <span className="rounded-[5px] bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">{filteredRoles.length} shown</span>
              </div>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <label className="relative min-w-0 flex-1">
                  <HugeiconsIcon icon={Search01Icon} size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search roles..." className="h-8 w-full rounded-[6px] border border-header-muted pl-8! pr-3 text-xs outline-none focus:border-primary-light" />
                </label>
                <select aria-label="Filter by scope" value={scope} onChange={(event) => setScope(event.target.value)} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-primary-light">
                  <option value="all">All scopes</option>
                  <option value="platform">Platform</option>
                  <option value="organization">Organization</option>
                </select>
              </div>
            </div>
            <div className="max-h-170 divide-y divide-slate-100 overflow-y-auto">
              {filteredRoles.map((role) => {
                const selected = String(selectedRole?.id) === String(role.id);
                return (
                  <button key={role.id} type="button" onClick={() => { setSelectedId(role.id); setDetailTab("permissions"); }} className={`flex w-full items-start gap-3 px-3 py-3 text-left transition-colors ${selected ? "bg-blue-50/70" : "hover:bg-slate-50"}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-700"><HugeiconsIcon icon={UserGroupIcon} size={18} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold capitalize text-slate-900">{prettify(role._name)}</span>
                        <span className="rounded-[4px] bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-600">{role._scope}</span>
                      </span>
                      <span className="mt-1 block line-clamp-2 text-[10px] text-slate-500">{role._description}</span>
                    </span>
                    <span className={`mt-1 rounded-[4px] px-1.5 py-1 text-[9px] font-semibold ${role.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{role.is_active ? "Active" : "Inactive"}</span>
                  </button>
                );
              })}
              {filteredRoles.length === 0 && (
                <p className="px-4 py-10 text-center text-xs text-slate-500">
                  {loadError ? "Unable to load role records." : "No roles match the current search and scope."}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-header-muted px-3 py-2.5 text-[10px] text-slate-500">
              <span>Showing {filteredRoles.length} of {normalizedRoles.length} roles</span>
              <Link href="/admin/roles-permissions/create" className="font-semibold text-blue-700 hover:text-blue-800">Create role</Link>
            </div>
          </section>

          <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
            {selectedRole ? (
              <>
                <div className="flex flex-col justify-between gap-3 border-b border-header-muted px-4 py-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold capitalize text-slate-900">{prettify(selectedRole._name)}</h3>
                      <span className="rounded-[5px] bg-sky-50 px-2 py-1 text-[9px] font-semibold text-sky-700">{selectedRole._scope} scope</span>
                      <span className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold ${selectedRole.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{selectedRole.is_active ? "Active" : "Inactive"}</span>
                    </div>
                    <p className="mt-1 max-w-2xl text-xs text-slate-600">{selectedRole._description}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link href={`/admin/roles-permissions/edit/${selectedRole.id}`} className="inline-flex h-8 items-center gap-2 rounded-[6px] border border-header-muted px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                      <HugeiconsIcon icon={Edit02Icon} size={15} />Edit role
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-b border-header-muted bg-slate-50/60 p-3 sm:grid-cols-4">
                  <MetricCard label="Modules with permissions" value={enabledModules} icon={Layers01Icon} tone="violet" />
                  <MetricCard label="Assigned permissions" value={grantedCount} icon={Shield02Icon} tone="emerald" />
                  <MetricCard label="Assigned users" value={selectedRole.assigned_users?.length ?? "0"} icon={UserGroupIcon} />
                  <MetricCard label="Last updated" value={dateLabel(selectedRole.updated_at)} icon={Calendar03Icon} tone="amber" />
                </div>

                <div className="flex flex-wrap gap-1 border-b border-header-muted">
                  {detailTabs.map((tab) => (
                    <button key={tab.id} type="button" onClick={() => setDetailTab(tab.id)} className={`inline-flex h-9 items-center gap-2 border-b-2 px-2 text-xs! font-semibold sm:px-3 ${detailTab === tab.id ? "border-blue-600 bg-blue-50/70 text-blue-800" : "border-transparent text-slate-600 hover:bg-slate-50"}`}>
                      <HugeiconsIcon icon={tab.icon} size={15} />{tab.label}
                    </button>
                  ))}
                </div>

                {detailTab === "permissions" && (
                  <div className="p-3 sm:p-4">
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-slate-900">Assigned permissions</h4>
                      <p className="mt-1 text-[10px] text-slate-500">Read-only permissions currently granted to this role.</p>
                    </div>
                    <div className="overflow-hidden rounded-[6px] border border-header-muted">
                      <div className="grid grid-cols-[minmax(130px,0.8fr)_minmax(0,1.7fr)] gap-3 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-700"><span>Module</span><span>Granted permissions</span></div>
                      {modules.map((module) => {
                        const granted = grantedByModule[module.name] || [];
                        return (
                          <div key={module.name} className="grid grid-cols-[minmax(130px,0.8fr)_minmax(0,1.7fr)] gap-3 border-t border-slate-100 px-3 py-3">
                            <span className="text-[11px] font-semibold capitalize text-slate-800">{prettify(module.name)}</span>
                            <div className="flex flex-wrap gap-1.5">
                              {granted.length ? granted.map((permission) => (
                                <span key={permission.id} className="inline-flex items-center rounded-[4px] border border-emerald-100 bg-emerald-50 px-2 py-1 text-[9px] font-medium text-emerald-800">{prettify(permission.code || permission.name || "")}</span>
                              )) : <span className="text-[10px] text-slate-400">No permissions assigned</span>}
                            </div>
                          </div>
                        );
                      })}
                      {modules.length === 0 && <p className="px-3 py-8 text-center text-xs text-slate-500">Permission catalog is unavailable.</p>}
                    </div>
                  </div>
                )}

                {detailTab === "assigned-users" && selectedRole?.assigned_users?.length ? (
                  <div className="p-3 grid grid-cols-2 gap-2">
                    {selectedRole.assigned_users.map((user) => (
                      <div key={user.email} className="rounded-[6px] border border-header-muted px-3 py-2.5 flex gap-2 items-center">
                        <div className="h-9 w-9 bg-slate-100 rounded-full flex justify-center items-center border border-header-muted">
                          {user.first_name.charAt(0)}{user.last_name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">
                            {user.first_name} {user.last_name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState title="Assigned users are unavailable" description="The current roles API does not provide the users assigned to this role. No sample assignments are displayed." />
                )}
                {detailTab === "details" && (
                  <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
                    <div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Role identity</p><p className="mt-2 text-xs font-semibold text-slate-800">{prettify(selectedRole._name)}</p><p className="mt-1 text-[10px] text-slate-500">ID: {selectedRole.id}</p></div>
                    <div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Description</p><p className="mt-2 text-xs text-slate-700">{selectedRole.description || "Not provided"}</p></div>
                    <div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Scope</p><p className="mt-2 text-xs font-semibold text-slate-800">{roleScope(selectedRole)}</p><p className="mt-1 text-[10px] text-slate-500">{selectedRole.organization_id == null ? "Global platform role" : `Organization ID: ${selectedRole.organization_id}`}</p></div>
                    <div className="rounded-[6px] border border-header-muted p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Lifecycle</p><p className="mt-2 text-xs text-slate-700">Created: {dateLabel(selectedRole.created_at)}</p><p className="mt-1 text-xs text-slate-700">Updated: {dateLabel(selectedRole.updated_at)}</p></div>
                  </div>
                )}
                {detailTab === "activity" && <EmptyState title="Activity log is unavailable" description="No role-specific activity endpoint is connected to this screen yet. Audit entries are not fabricated." />}
              </>
            ) : <EmptyState title="No role selected" description="Choose a role from the directory to inspect its configuration." />}
          </section>
        </div>
      ) : activeTab === "permission-sets" ? (
        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <EmptyState title="Permission sets are not connected" description="The current backend does not expose permission-set records. This tab is retained without showing placeholder data." />
        </section>
      ) : (
        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <EmptyState title="Role assignments are not connected" description="The current backend does not expose role-assignment records for this workspace. No sample users or assignments are displayed." />
        </section>
      )}
    </main>
  );
}
