"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Shield02Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { updateRoleAction } from "@/lib/actions/admin/rolesAction";

const prettify = (value = "") => value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const ACTIONS = ["view", "create", "edit", "delete", "export", "manage"];

const getPermissionAction = (permission) => {
  if (permission.action) return String(permission.action).toLowerCase();

  const segments = String(permission.code || "").toLowerCase().split(/[:._-]/);
  return segments.find((segment) => ACTIONS.includes(segment))
    || segments[segments.length - 1]
    || "other";
};

export default function EditRoleForm({ role, allPermissions = {} }) {
  const modules = useMemo(() => Object.entries(allPermissions).map(([name, permissions]) => ({ name, permissions: permissions || [] })), [allPermissions]);
  const initialIds = useMemo(() => Object.values(role.permissions || {}).flat().map((permission) => permission.id), [role]);
  const [name, setName] = useState(role.name || "");
  const [description, setDescription] = useState(role.description || "");
  const [isActive, setIsActive] = useState(Boolean(role.is_active));
  const [selectedIds, setSelectedIds] = useState(() => new Set(initialIds));
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const filteredModules = modules.filter((module) => !query || module.name.toLowerCase().includes(query.toLowerCase()) || module.permissions.some((permission) => String(permission.code || "").toLowerCase().includes(query.toLowerCase())));
  const actionColumns = [...new Set(modules.flatMap((module) => module.permissions.map(getPermissionAction)))].sort((a, b) => {
    const aIndex = ACTIONS.indexOf(a);
    const bIndex = ACTIONS.indexOf(b);
    return (aIndex === -1 ? ACTIONS.length : aIndex) - (bIndex === -1 ? ACTIONS.length : bIndex);
  });
  const selectedCount = selectedIds.size;
  const togglePermission = (id, checked) => setSelectedIds((current) => {
    const next = new Set(current);
    if (checked) next.add(id); else next.delete(id);
    return next;
  });
  const toggleModule = (module, checked) => setSelectedIds((current) => {
    const next = new Set(current);
    module.permissions.forEach((permission) => checked ? next.add(permission.id) : next.delete(permission.id));
    return next;
  });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Role name must contain at least 2 characters.");
    if (name.trim().length > 100) return setError("Role name cannot exceed 100 characters.");
    if (description.length > 500) return setError("Description cannot exceed 500 characters.");
    setSaving(true);
    const result = await updateRoleAction({ id: role.id, name: name.trim(), description: description.trim() || null, is_active: isActive, permission_ids: [...selectedIds] });
    setSaving(false);
    if (!result.success) return setError(result.message);
    setSaved(true);
  };

  return <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-3 pb-8">
    <div className="flex items-center justify-between gap-3"><div className="text-[11px] text-slate-500"><Link href="/admin/roles-permissions" className="hover:text-primary">Roles &amp; Permissions</Link><span className="mx-2">/</span><span className="font-semibold text-slate-800">Edit role</span></div><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-header-muted px-3 text-xs font-semibold text-slate-700"><HugeiconsIcon icon={ArrowLeft01Icon} size={15} />Back to roles</Link></div>
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-header-muted bg-white p-4"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-blue-50 text-blue-700"><HugeiconsIcon icon={Shield02Icon} size={22} /></span><div><h1 className="text-lg font-semibold text-slate-900">Edit role</h1><p className="mt-0.5 text-xs text-slate-500">Update role information and its assigned permissions.</p></div></div><span className="rounded-[5px] bg-slate-100 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">Role ID: {role.id}</span></section>
    <form onSubmit={submit} className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="flex min-w-0 flex-col gap-3">
        <section className="rounded-[6px] border border-header-muted bg-white p-4"><h2 className="text-sm font-semibold text-slate-900">Role information</h2><p className="mb-4 mt-1 text-[10px] text-slate-500">Change the role name, description and status.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Role name</span><input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required className="h-10 rounded-[6px] border border-header-muted px-3 text-xs outline-none focus:border-primary-light" /></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] font-semibold text-slate-700">Status</span><select value={isActive ? "active" : "inactive"} onChange={(event) => setIsActive(event.target.value === "active")} className="h-10 rounded-[6px] border border-header-muted bg-white px-3 text-xs outline-none focus:border-primary-light"><option value="active">Active</option><option value="inactive">Inactive</option></select></label>
            <label className="flex flex-col gap-1.5 md:col-span-2"><span className="text-[11px] font-semibold text-slate-700">Description</span><textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={500} rows={3} className="rounded-[6px] border border-header-muted px-3 py-2.5 text-xs outline-none focus:border-primary-light" /></label>
          </div>
        </section>
        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-header-muted p-4"><div><h2 className="text-sm font-semibold text-slate-900">Module permissions</h2><p className="mt-1 text-[10px] text-slate-500">Select the actions this role is allowed to perform.</p></div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search modules or permissions..." className="h-9 w-full rounded-[6px] border border-header-muted px-3 text-[10px] outline-none focus:border-primary-light sm:w-64" /></div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-header-muted bg-slate-50/70 px-4 py-2.5 text-[10px] text-slate-600"><span><b className="text-slate-900">{selectedCount}</b> permissions selected</span><span>{modules.filter((module) => module.permissions.some((permission) => selectedIds.has(permission.id))).length} modules enabled</span></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-slate-600">Module</th>
                  {actionColumns.map((action) => <th key={action} className="px-2 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">{prettify(action)}</th>)}
                  <th className="px-3 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">All</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredModules.map((module) => {
                  const selectedInModule = module.permissions.filter((permission) => selectedIds.has(permission.id)).length;
                  return <tr key={module.name} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3"><p className="text-[11px] font-semibold capitalize text-slate-800">{prettify(module.name)}</p><p className="mt-0.5 text-[9px] text-slate-500">{selectedInModule} of {module.permissions.length} selected</p></td>
                    {actionColumns.map((action) => {
                      const permission = module.permissions.find((item) => getPermissionAction(item) === action);
                      return <td key={action} className="px-2 py-3 text-center">{permission ? <input type="checkbox" aria-label={`${prettify(module.name)} ${prettify(action)}`} checked={selectedIds.has(permission.id)} onChange={(event) => togglePermission(permission.id, event.target.checked)} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" /> : <span className="text-slate-300">—</span>}</td>;
                    })}
                    <td className="px-3 py-3 text-center"><input type="checkbox" aria-label={`Select all ${prettify(module.name)} permissions`} checked={module.permissions.length > 0 && selectedInModule === module.permissions.length} onChange={(event) => toggleModule(module, event.target.checked)} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" /></td>
                  </tr>;
                })}
              </tbody>
            </table>
            {!filteredModules.length && <p className="px-4 py-8 text-center text-xs text-slate-500">No matching modules or permissions.</p>}
          </div>
        </section>
      </div>
      <aside className="flex flex-col gap-3 xl:sticky xl:top-4">
        <section className="rounded-[6px] border border-header-muted bg-white p-4"><h3 className="text-xs font-semibold text-slate-900">Change summary</h3><div className="mt-3 space-y-3"><div><p className="text-[9px] text-slate-500">Role</p><p className="mt-1 text-sm font-semibold text-slate-900">{name || "Untitled role"}</p></div><div className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-[10px] text-slate-500">Status</span><span className="text-[10px] font-semibold text-slate-700">{isActive ? "Active" : "Inactive"}</span></div><div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3"><div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{modules.filter((module) => module.permissions.some((permission) => selectedIds.has(permission.id))).length}</p><p className="text-[9px] text-slate-500">Modules</p></div><div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{selectedCount}</p><p className="text-[9px] text-slate-500">Permissions</p></div></div></div></section>
        <section className="rounded-[6px] border border-header-muted bg-white p-4"><p className="text-[10px] leading-4 text-slate-600">Changes are saved to the role and recorded by the server's role audit log.</p></section>
      </aside>
      {error && <p role="alert" className="rounded-[6px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 xl:col-span-2">{error}</p>}
      <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border border-header-muted bg-white/95 px-4 py-3 backdrop-blur xl:col-span-2"><p className="text-[10px] text-slate-500">Review the selected permissions before saving.</p><div className="flex gap-2"><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center rounded-[6px] border border-header-muted px-4 text-xs font-semibold text-slate-700">Cancel</Link><button type="submit" disabled={saving} className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-primary-light px-4 text-xs font-semibold text-white disabled:opacity-60">{saving ? "Saving..." : "Save changes"}</button></div></div>
    </form>
    {saved && <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-slate-950/35 p-4"><div role="dialog" aria-modal="true" className="w-full max-w-sm rounded-[8px] border border-header-muted bg-white p-5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={22} /></span><h2 className="mt-3 text-base font-semibold text-slate-900">Role updated</h2><p className="mt-1 text-xs leading-5 text-slate-600">The role and its permissions have been saved successfully.</p><div className="mt-4 flex justify-end"><Link href="/admin/roles-permissions" className="inline-flex h-9 items-center rounded-[6px] bg-primary-light px-3 text-xs font-semibold text-white">Back to roles</Link></div></div></div>}
  </main>;
}
