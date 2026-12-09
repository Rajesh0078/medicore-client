"use client";

import { useMemo, useState } from "react";
import React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Shield02Icon, Search01Icon, ArrowLeft01Icon, CheckmarkCircle02Icon, Layers01Icon, UserGroupIcon, Building03Icon, LockKeyIcon } from "@hugeicons/core-free-icons";

const PERMISSION_GROUPS = [
  { category: "Workspace", description: "Core workspace access and navigation", modules: [{ id: "dashboard", name: "Dashboard", description: "Operational overview and assigned metrics", actions: ["view", "export"] }, { id: "notifications", name: "Notifications", description: "System and workflow notifications", actions: ["view", "manage"] }] },
  { category: "Organization", description: "Organization structure and administration", modules: [{ id: "organizations", name: "Organizations", description: "Organization profile and configuration", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "facilities", name: "Facilities", description: "Hospitals, clinics, laboratories and pharmacies", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "departments", name: "Departments", description: "Department structure and assignments", actions: ["view", "create", "edit", "delete", "export", "manage"] }] },
  { category: "People & Access", description: "Staff directory and access governance", modules: [{ id: "users", name: "Users & Staff", description: "Staff profiles, invitations and access status", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "roles", name: "Roles & Permissions", description: "Role definitions and permission assignments", actions: ["view", "create", "edit", "delete", "export", "manage"] }] },
  { category: "Operations", description: "Day-to-day facility operations", modules: [{ id: "work-orders", name: "Work Orders", description: "Maintenance requests and work order lifecycle", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "assets", name: "Assets & Equipment", description: "Asset register, service history and allocation", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "inventory", name: "Inventory", description: "Stock, procurement and inventory transfers", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "pharmacy", name: "Pharmacy", description: "Pharmacy inventory and dispensing operations", actions: ["view", "create", "edit", "delete", "export", "manage"] }, { id: "laboratory", name: "Laboratory", description: "Laboratory operations and diagnostic workflows", actions: ["view", "create", "edit", "delete", "export", "manage"] }] },
  { category: "Governance", description: "Reporting, compliance and platform controls", modules: [{ id: "reports", name: "Reports & Analytics", description: "Operational reports and data exports", actions: ["view", "export"] }, { id: "audit-logs", name: "Audit Logs", description: "Review system activity and security events", actions: ["view", "export"] }, { id: "settings", name: "Settings", description: "Workspace preferences and configuration", actions: ["view", "edit", "manage"] }, { id: "documents", name: "Documents", description: "Policies, operational documents and records", actions: ["view", "create", "edit", "delete", "export", "manage"] }] },
];
const ACTIONS = ["view", "create", "edit", "delete", "export", "manage"];
const TEMPLATES = {
  "": [],
  "Facility Admin": PERMISSION_GROUPS.flatMap((group) => group.modules.map((module) => module.id)),
  Doctor: ["dashboard", "notifications", "departments", "users", "assets", "laboratory", "documents", "reports"],
  "Read-only Auditor": ["dashboard", "organizations", "facilities", "departments", "users", "work-orders", "assets", "inventory", "pharmacy", "laboratory", "reports", "audit-logs", "documents"],
};
const initialPermissions = (template = "") => Object.fromEntries(PERMISSION_GROUPS.flatMap((group) => group.modules.map((module) => [module.id, template === "Facility Admin" ? module.actions : template === "Doctor" && TEMPLATES.Doctor.includes(module.id) ? module.actions.filter((a) => ["view", "export"].includes(a)) : template === "Read-only Auditor" && TEMPLATES["Read-only Auditor"].includes(module.id) ? module.actions.filter((a) => ["view", "export"].includes(a)) : []])));

function Toggle({ checked, onChange, label, disabled = false }) {
  return <input type="checkbox" aria-label={label} checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 cursor-pointer rounded accent-emerald-600 disabled:cursor-not-allowed disabled:opacity-20" />;
}

export default function CreateRoleForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [scope, setScope] = useState("organization");
  const [status, setStatus] = useState("active");
  const [template, setTemplate] = useState("");
  const [permissions, setPermissions] = useState(() => initialPermissions());
  const [query, setQuery] = useState("");
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const allModules = PERMISSION_GROUPS.flatMap((group) => group.modules);
  const filteredGroups = useMemo(() => PERMISSION_GROUPS.map((group) => ({ ...group, modules: group.modules.filter((module) => !query || (module.name + module.description + group.category).toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.modules.length), [query]);
  const selectedCount = Object.values(permissions).reduce((total, actions) => total + actions.length, 0);
  const enabledModules = Object.values(permissions).filter((actions) => actions.length > 0).length;
  const togglePermission = (moduleId, action, checked) => setPermissions((current) => ({ ...current, [moduleId]: checked ? [...new Set([...(current[moduleId] || []), action])] : (current[moduleId] || []).filter((item) => item !== action) }));
  const toggleGroup = (group, checked) => setPermissions((current) => ({ ...current, ...Object.fromEntries(group.modules.map((module) => [module.id, checked ? [...module.actions] : []])) }));
  const applyTemplate = (value) => { setTemplate(value); setPermissions(initialPermissions(value)); };
  const submit = () => {
    const next = {};
    if (!name.trim()) next.name = "Enter a role name.";
    if (!description.trim()) next.description = "Add a short description so administrators understand this role.";
    if (!selectedCount) next.permissions = "Select at least one permission before creating this role.";
    setErrors(next);
    if (!Object.keys(next).length) setSaved(true);
  };

  return <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-3 pb-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2 text-[11px] text-slate-500"><Link href="/admin/roles-permissions" className="hover:text-primary">Roles &amp; Permissions</Link><span>/</span><span className="font-semibold text-slate-800">Create Role</span></div><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} />Back to roles</Link></div>
    <section className="flex flex-col justify-between gap-3 rounded-[6px] border border-header-muted bg-white px-4 py-3 sm:flex-row sm:items-center"><div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-800"><HugeiconsIcon icon={Shield02Icon} size={24} /></span><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Access governance</p><h1 className="mt-0.5 text-lg font-semibold text-slate-900">Create role</h1><p className="mt-0.5 text-xs text-slate-600">Define a reusable access profile and configure granular module permissions.</p></div></div><span className="rounded-[5px] border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[10px] font-semibold text-blue-700">Demo mode · Not saved to server</span></section>

    <div className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex min-w-0 flex-col gap-3">
        <section className="rounded-[6px] border border-header-muted bg-white p-4">
          <div className="mb-4 flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-slate-100 text-slate-700"><HugeiconsIcon icon={Building03Icon} size={17} /></span><div><h2 className="text-sm font-semibold text-slate-900">Role information</h2><p className="mt-0.5 text-[10px] text-slate-500">Set the role identity, scope and default status.</p></div></div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Role name <b className="text-rose-600">*</b></span><input value={name} onChange={(e) => { setName(e.target.value); setErrors((v) => ({ ...v, name: "" })); }} maxLength={60} placeholder="e.g. Facility Operations Manager" className="h-10 rounded-[6px] border border-header-muted px-3 text-xs outline-none focus:border-primary-light" /><span className="text-[9px] text-rose-600">{errors.name}</span></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Role scope <b className="text-rose-600">*</b></span><select value={scope} onChange={(e) => setScope(e.target.value)} className="h-10 rounded-[6px] border border-header-muted bg-white px-3 text-xs outline-none focus:border-primary-light"><option value="platform">Platform — all organizations</option><option value="organization">Organization — one organization</option><option value="facility">Facility — selected facilities</option></select><span className="text-[9px] text-slate-500">Controls where this role can be assigned.</span></label>
            <label className="flex flex-col gap-1.5 md:col-span-2"><span className="text-[11px] font-semibold text-slate-700">Description <b className="text-rose-600">*</b></span><textarea value={description} onChange={(e) => { setDescription(e.target.value); setErrors((v) => ({ ...v, description: "" })); }} maxLength={240} rows={3} placeholder="Describe the responsibilities and access boundaries of this role..." className="resize-y rounded-[6px] border border-header-muted px-3 py-2.5 text-xs outline-none focus:border-primary-light" /><div className="flex justify-between"><span className="text-[9px] text-rose-600">{errors.description}</span><span className="text-[9px] text-slate-400">{description.length}/240</span></div></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Status</span><select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-[6px] border border-header-muted bg-white px-3 text-xs outline-none focus:border-primary-light"><option value="active">Active</option><option value="inactive">Inactive</option></select></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Start from template</span><select value={template} onChange={(e) => applyTemplate(e.target.value)} className="h-10 rounded-[6px] border border-header-muted bg-white px-3 text-xs outline-none focus:border-primary-light"><option value="">Blank role</option><option value="Facility Admin">Facility Admin</option><option value="Doctor">Doctor — read-oriented clinical access</option><option value="Read-only Auditor">Read-only Auditor</option></select></label>
          </div>
        </section>

        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-header-muted p-4 lg:flex-row lg:items-center"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-violet-50 text-violet-700"><HugeiconsIcon icon={Layers01Icon} size={17} /></span><div><h2 className="text-sm font-semibold text-slate-900">Module permissions</h2><p className="mt-0.5 text-[10px] text-slate-500">Choose exactly which actions this role can perform.</p></div></div><div className="flex flex-wrap gap-2"><label className="relative"><HugeiconsIcon icon={Search01Icon} size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a module..." className="h-9 w-full rounded-[6px] border border-header-muted pl-8 pr-2 text-[11px] outline-none focus:border-primary-light sm:w-48" /></label><button type="button" onClick={() => setPermissions(Object.fromEntries(allModules.map((module) => [module.id, [...module.actions]])))} className="h-9 rounded-[6px] border border-header-muted px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50">Select all</button><button type="button" onClick={() => setPermissions(initialPermissions())} className="h-9 rounded-[6px] border border-header-muted px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50">Clear all</button></div></div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-header-muted bg-slate-50/70 px-4 py-2.5"><div className="flex items-center gap-4 text-[10px] text-slate-600"><span><b className="text-slate-900">{enabledModules}</b> / {allModules.length} modules enabled</span><span><b className="text-slate-900">{selectedCount}</b> permissions selected</span></div><span className="text-[9px] text-slate-400">Unavailable actions are disabled per module</span></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-slate-600">Module</th>
                  {ACTIONS.map((action) => <th key={action} className="px-2 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">{action}</th>)}
                  <th className="px-3 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">All</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredGroups.map((group) => <React.Fragment key={group.category}>
                  <tr className="bg-slate-50/70">
                    <td colSpan={ACTIONS.length + 2} className="px-4 py-2">
                      <div className="flex items-center justify-between gap-3">
                        <div><p className="text-[10px] font-semibold text-slate-800">{group.category}</p><p className="text-[9px] text-slate-500">{group.description}</p></div>
                        <label className="flex items-center gap-2 text-[9px] font-semibold text-slate-600"><Toggle label={`Select all ${group.category} permissions`} checked={group.modules.every((module) => module.actions.every((action) => (permissions[module.id] || []).includes(action)))} onChange={(checked) => toggleGroup(group, checked)} />Select group</label>
                      </div>
                    </td>
                  </tr>
                  {group.modules.map((module) => <tr key={module.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-2.5"><p className="text-[11px] font-semibold text-slate-800">{module.name}</p><p className="mt-0.5 text-[9px] text-slate-500">{module.description}</p></td>
                    {ACTIONS.map((action) => { const allowed = module.actions.includes(action); return <td key={action} className="px-2 py-2.5 text-center"><Toggle label={`${module.name} ${action}`} checked={(permissions[module.id] || []).includes(action)} disabled={!allowed} onChange={(checked) => togglePermission(module.id, action, checked)} /></td>; })}
                    <td className="px-3 py-2.5 text-center"><Toggle label={`Select all ${module.name} permissions`} checked={module.actions.length > 0 && module.actions.every((action) => (permissions[module.id] || []).includes(action))} onChange={(checked) => setPermissions((current) => ({ ...current, [module.id]: checked ? [...module.actions] : [] }))} /></td>
                  </tr>)}
                </React.Fragment>)}
              </tbody>
            </table>
          </div>
          {errors.permissions && <p className="border-t border-rose-100 bg-rose-50 px-4 py-2 text-[10px] text-rose-700">{errors.permissions}</p>}
          <div className="border-t border-header-muted bg-slate-50/60 px-4 py-3 text-[9px] leading-4 text-slate-500">Permission selections are a UI preview. Final permission keys and validation rules will be aligned with the backend permission catalog during API integration.</div>
        </section>
      </div>

      <aside className="flex flex-col gap-3 xl:sticky xl:top-4">
        <section className="rounded-[6px] border border-header-muted bg-white p-4"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-700"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={17} /></span><div><h3 className="text-xs font-semibold text-slate-900">Role summary</h3><p className="text-[9px] text-slate-500">Live configuration preview</p></div></div><div className="mt-4 space-y-3"><div><p className="text-[9px] uppercase tracking-wide text-slate-400">Role name</p><p className="mt-1 break-words text-sm font-semibold text-slate-900">{name || "New role"}</p></div><div className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-[10px] text-slate-500">Scope</span><span className="rounded-[5px] bg-sky-50 px-2 py-1 text-[9px] font-semibold text-sky-700">{scope === "platform" ? "Platform" : scope === "facility" ? "Facility" : "Organization"}</span></div><div className="flex items-center justify-between"><span className="text-[10px] text-slate-500">Status</span><span className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold ${status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{status === "active" ? "Active" : "Inactive"}</span></div><div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3"><div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{enabledModules}</p><p className="text-[9px] text-slate-500">Modules</p></div><div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{selectedCount}</p><p className="text-[9px] text-slate-500">Permissions</p></div></div></div></section>
        <section className="rounded-[6px] border border-header-muted bg-white p-4"><div className="flex items-center gap-2"><HugeiconsIcon icon={LockKeyIcon} size={16} className="text-slate-500" /><h3 className="text-xs font-semibold text-slate-900">Access control guidance</h3></div><ul className="mt-3 space-y-2 text-[10px] leading-4 text-slate-600"><li>• Grant only the access required for the role&apos;s responsibilities.</li><li>• Avoid Delete and Manage permissions unless operationally necessary.</li><li>• Keep platform-wide access limited to trusted administrators.</li><li>• Review the permission matrix before confirming the role.</li></ul></section>
        <section className="rounded-[6px] border border-blue-200 bg-blue-50 p-3"><p className="text-[10px] font-semibold text-blue-900">Demo preview</p><p className="mt-1 text-[9px] leading-4 text-blue-800">Create Role currently validates and previews your configuration locally. It does not create a database record or grant real access.</p></section>
      </aside>
    </div>
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border border-header-muted bg-white/95 px-4 py-3 backdrop-blur"><p className="text-[10px] text-slate-500">Review role information and permissions before confirming.</p><div className="flex gap-2"><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center rounded-[6px] border border-header-muted px-4 text-xs font-semibold text-slate-700">Cancel</Link><button type="button" onClick={submit} className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-primary-light px-4 text-xs font-semibold text-white hover:opacity-90"> <HugeiconsIcon icon={Shield02Icon} size={15} />Create Role</button></div></div>
    {saved && <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-slate-950/35 p-4"><div role="dialog" aria-modal="true" className="w-full max-w-md rounded-[8px] border border-header-muted bg-white p-5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={22} /></span><h2 className="mt-3 text-base font-semibold text-slate-900">Role configuration is ready</h2><p className="mt-1 text-xs leading-5 text-slate-600"><b>{name}</b> has {selectedCount} selected permissions across {enabledModules} modules. This is a demo confirmation; nothing has been saved to the server.</p><div className="mt-4 flex justify-end gap-2"><button type="button" onClick={() => setSaved(false)} className="h-9 rounded-[6px] border border-header-muted px-3 text-xs font-semibold text-slate-700">Continue editing</button><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center rounded-[6px] bg-primary-light px-3 text-xs font-semibold text-white">Back to roles</Link></div></div></div>}
  </main>;
}
