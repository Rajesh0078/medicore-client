"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Shield02Icon, UserGroupIcon, Edit02Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons";

const prettify = (value = "") => value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
const roleScope = (role) => role.organization_id == null ? "Platform" : "Organization";

export default function RolesPermissionsWorkspace({ roles = [], allPermissions = {} }) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(roles[0]?.id ?? null);
  const filteredRoles = useMemo(() => roles.filter((role) => [role.name, role.description, String(role.id)].some((value) => String(value || "").toLowerCase().includes(search.toLowerCase()))), [roles, search]);
  const selectedRole = filteredRoles.find((role) => String(role.id) === String(selectedId)) || filteredRoles[0] || null;
  const modules = Object.entries(allPermissions || {}).map(([name, permissions]) => ({
    name,
    permissions: permissions || [],
    granted: selectedRole?.permissions?.[name] || [],
  }));
  const permissionCount = modules.reduce((count, module) => count + module.granted.length, 0);

  return <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 pb-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-lg font-semibold text-slate-900">Roles &amp; Permissions</h1><p className="mt-1 text-xs text-slate-500">Manage role access and review permissions assigned to each role.</p></div>
      <Link href="/admin/roles-permissions/create" className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-primary-light px-3 text-xs font-semibold text-white"><HugeiconsIcon icon={Shield02Icon} size={16} />Create role</Link>
    </div>
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(300px,0.75fr)_minmax(0,1.5fr)]">
      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="border-b border-header-muted p-3"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-slate-900">Roles <span className="text-slate-500">({roles.length})</span></h2><span className="text-[10px] text-slate-500">{filteredRoles.length} shown</span></div>
          <label className="relative mt-3 block"><HugeiconsIcon icon={Search01Icon} size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search roles..." className="h-9 w-full rounded-[6px] border border-header-muted pl-8 pr-3 text-xs outline-none focus:border-primary-light" /></label>
        </div>
        <div className="max-h-[680px] divide-y divide-slate-100 overflow-y-auto">
          {filteredRoles.map((role) => <button key={role.id} type="button" onClick={() => setSelectedId(role.id)} className={`flex w-full items-start gap-3 px-3 py-3 text-left hover:bg-slate-50 ${String(selectedRole?.id) === String(role.id) ? "bg-blue-50/70" : ""}`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-700"><HugeiconsIcon icon={UserGroupIcon} size={18} /></span>
            <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-1.5"><span className="text-xs font-semibold capitalize text-slate-900">{prettify(role.name)}</span><span className="rounded-[4px] bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-600">{roleScope(role)}</span></span><span className="mt-1 block line-clamp-2 text-[10px] text-slate-500">{role.description || "No description provided."}</span></span>
            <span className={`mt-1 rounded-[4px] px-1.5 py-1 text-[9px] font-semibold ${role.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{role.is_active ? "Active" : "Inactive"}</span>
          </button>)}
          {!filteredRoles.length && <p className="px-4 py-10 text-center text-xs text-slate-500">No roles found.</p>}
        </div>
      </section>
      <section className="min-w-0 overflow-hidden rounded-[6px] border border-header-muted bg-white">
        {selectedRole ? <>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-header-muted p-4">
            <div><div className="flex flex-wrap items-center gap-2"><h2 className="text-base font-semibold capitalize text-slate-900">{prettify(selectedRole.name)}</h2><span className="rounded-[4px] bg-sky-50 px-2 py-1 text-[9px] font-semibold text-sky-700">{roleScope(selectedRole)} scope</span><span className={`rounded-[4px] px-2 py-1 text-[9px] font-semibold ${selectedRole.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{selectedRole.is_active ? "Active" : "Inactive"}</span></div><p className="mt-1 max-w-2xl text-xs text-slate-600">{selectedRole.description || "No description provided."}</p></div>
            <Link href={`/admin/roles-permissions/edit/${selectedRole.id}`} className="inline-flex h-8 shrink-0 items-center gap-2 rounded-[6px] border border-header-muted px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"><HugeiconsIcon icon={Edit02Icon} size={15} />Edit role</Link>
          </div>
          <div className="grid grid-cols-2 gap-2 border-b border-header-muted bg-slate-50/60 p-3 sm:grid-cols-3">
            <div className="rounded-[6px] border border-header-muted bg-white p-3"><p className="text-[10px] text-slate-500">Modules with permissions</p><p className="mt-1 text-lg font-semibold text-slate-900">{modules.filter((module) => module.granted.length).length}</p></div>
            <div className="rounded-[6px] border border-header-muted bg-white p-3"><p className="text-[10px] text-slate-500">Assigned permissions</p><p className="mt-1 text-lg font-semibold text-slate-900">{permissionCount}</p></div>
            <div className="col-span-2 rounded-[6px] border border-header-muted bg-white p-3 sm:col-span-1"><p className="text-[10px] text-slate-500">Role ID</p><p className="mt-1 text-lg font-semibold text-slate-900">{selectedRole.id}</p></div>
          </div>
          <div className="p-4"><div className="mb-3"><h3 className="text-sm font-semibold text-slate-900">Assigned permissions</h3><p className="mt-1 text-[10px] text-slate-500">Read-only view of the permissions currently granted to this role. Use Edit role to change access.</p></div>
            <div className="overflow-hidden rounded-[6px] border border-header-muted">
              <div className="grid grid-cols-[minmax(150px,1fr)_minmax(0,2fr)] gap-3 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-700"><span>Module</span><span>Granted permissions</span></div>
              {modules.map((module) => <div key={module.name} className="grid grid-cols-[minmax(150px,1fr)_minmax(0,2fr)] gap-3 border-t border-slate-100 px-3 py-3">
                <span className="text-[11px] font-semibold capitalize text-slate-800">{prettify(module.name)}</span>
                <div className="flex flex-wrap gap-1.5">{module.granted.length ? module.granted.map((permission) => <span key={permission.id} className="inline-flex items-center rounded-[4px] border border-emerald-100 bg-emerald-50 px-2 py-1 text-[9px] font-medium text-emerald-800">{prettify(permission.code)}</span>) : <span className="text-[10px] text-slate-400">No permissions assigned</span>}</div>
              </div>)}
            </div>
          </div>
        </> : <div className="flex min-h-80 items-center justify-center p-8 text-center text-xs text-slate-500">Select a role to view its permissions.</div>}
      </section>
    </div>
  </main>;
}
