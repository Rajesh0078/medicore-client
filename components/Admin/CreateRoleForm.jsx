"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Shield02Icon,
  Search01Icon,
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  Layers01Icon,
  LockKeyIcon,
} from "@hugeicons/core-free-icons";
import { createRoleAction } from "@/lib/actions/admin/rolesAction";

const ACTIONS = ["read", "create", "update", "delete", "assign_permissions", "export", "manage"];

const prettify = (value = "") =>
  String(value).replaceAll("_", " ").replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const getPermissionAction = (permission) => {
  if (permission.action) return String(permission.action).toLowerCase();
  const code = String(permission.code || "").toLowerCase();
  if (ACTIONS.includes(code)) return code;
  const segments = code.split(/[:._-]/);
  return segments.find((segment) => ACTIONS.includes(segment)) || segments[segments.length - 1] || "other";
};

const actionLabel = (action) => ({
  read: "View",
  update: "Update",
  assign_permissions: "Assign permissions",
}[action] || prettify(action));

export default function CreateRoleForm({ allPermissions = {}, permissionLoadError = false }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const modules = useMemo(
    () => Object.entries(allPermissions || {}).map(([moduleName, permissions]) => ({
      name: moduleName,
      permissions: Array.isArray(permissions) ? permissions : [],
    })),
    [allPermissions],
  );

  const actionColumns = useMemo(() => [...new Set(
    modules.flatMap((module) => module.permissions.map(getPermissionAction)),
  )].sort((a, b) => {
    const aIndex = ACTIONS.indexOf(a);
    const bIndex = ACTIONS.indexOf(b);
    return (aIndex === -1 ? ACTIONS.length : aIndex) - (bIndex === -1 ? ACTIONS.length : bIndex);
  }), [modules]);

  const filteredModules = modules.filter((module) =>
    !query
    || module.name.toLowerCase().includes(query.toLowerCase())
    || module.permissions.some((permission) =>
      String(permission.code || "").toLowerCase().includes(query.toLowerCase()),
    ),
  );

  const selectedCount = selectedIds.size;
  const enabledModules = modules.filter((module) =>
    module.permissions.some((permission) => selectedIds.has(permission.id)),
  ).length;

  const togglePermission = (permissionId, checked) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(permissionId);
      else next.delete(permissionId);
      return next;
    });
  };

  const toggleModule = (module, checked) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      module.permissions.forEach((permission) => {
        if (checked) next.add(permission.id);
        else next.delete(permission.id);
      });
      return next;
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    const normalizedName = name.trim();
    if (normalizedName.length < 2) return setError("Role name must contain at least 2 characters.");
    if (normalizedName.length > 100) return setError("Role name cannot exceed 100 characters.");
    if (description.trim().length > 500) return setError("Description cannot exceed 500 characters.");
    if (selectedIds.size === 0) return setError("Select at least one permission before creating this role.");

    setSaving(true);
    try {
      const result = await createRoleAction({
        name: normalizedName,
        description: description.trim() || null,
        permission_ids: [...selectedIds],
      });

      if (!result.success) {
        setError(result.message || "Unable to create role.");
        return;
      }

      router.replace("/admin/roles-permissions");
      router.refresh();
    } catch (submitError) {
      setError(submitError?.message || "Unable to create the role. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-3 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <Link href="/admin/roles-permissions" className="hover:text-primary">Roles &amp; Permissions</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Create Role</span>
        </div>
        <Link href="/admin/roles-permissions" className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />Back to roles
        </Link>
      </div>

      <section className="flex flex-col justify-between gap-3 rounded-[6px] border border-header-muted bg-white px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-800">
            <HugeiconsIcon icon={Shield02Icon} size={24} />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Access governance</p>
            <h1 className="mt-0.5 text-lg font-semibold text-slate-900">Create role</h1>
            <p className="mt-0.5 text-xs text-slate-600">Create a role and assign permissions from the live backend permission catalog.</p>
          </div>
        </div>
        <span className="rounded-[5px] border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700">Connected to API</span>
      </section>

      <form onSubmit={submit} className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-3">
          <section className="rounded-[6px] border border-header-muted bg-white p-4">
            <div className="mb-3 flex items-center border-b border-header-muted pb-2">
              <span className="mr-2 h-5 w-1 rounded-[4px] bg-primary-light" />
              <h2 className="text-xs font-semibold uppercase text-gray-600">Role information</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-gray-700">Role name <b className="text-rose-600">*</b></span>
                <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required placeholder="e.g. Facility Operations Manager" className="h-8 w-full rounded-[6px] border border-header-muted px-3 text-xs font-semibold outline-none placeholder:font-light placeholder:text-slate-400 focus:border-primary-light/60" />
                <span className="text-[9px] text-slate-400">{name.trim().length}/100 characters</span>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-gray-700">Description</span>
                <textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={500} rows={3} placeholder="Describe this role's responsibilities and access boundaries..." className="min-h-20 resize-y rounded-[6px] border border-header-muted px-3 py-2 text-xs outline-none focus:border-primary-light/60" />
                <span className="text-right text-[9px] text-slate-400">{description.length}/500 characters</span>
              </label>
            </div>
            <p className="mt-3 rounded-[6px] bg-slate-50 px-3 py-2 text-[10px] leading-4 text-slate-600">
              Role scope and default active status are assigned by the backend from your authenticated account. They cannot be overridden from this form.
            </p>
          </section>

          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-header-muted p-4 lg:flex-row lg:items-center">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-violet-50 text-violet-700"><HugeiconsIcon icon={Layers01Icon} size={17} /></span>
                <div><h2 className="text-sm font-semibold text-slate-900">Module permissions</h2><p className="mt-0.5 text-[10px] text-slate-500">Select actions from the permissions configured in MediCore.</p></div>
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="relative">
                  <HugeiconsIcon icon={Search01Icon} size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a module..." className="h-8 w-full rounded-[6px] border border-header-muted pl-8 pr-2 text-[11px] outline-none focus:border-primary-light sm:w-48" />
                </label>
                <button type="button" onClick={() => setSelectedIds(new Set(modules.flatMap((module) => module.permissions.map((permission) => permission.id))))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50">Select all</button>
                <button type="button" onClick={() => setSelectedIds(new Set())} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50">Clear all</button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-header-muted bg-slate-50/70 px-4 py-2.5 text-[10px] text-slate-600">
              <span><b className="text-slate-900">{enabledModules}</b> modules enabled</span>
              <span><b className="text-slate-900">{selectedCount}</b> permissions selected</span>
            </div>
            {modules.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-slate-600">Module</th>
                      {actionColumns.map((action) => <th key={action} className="px-2 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">{actionLabel(action)}</th>)}
                      <th className="px-3 py-3 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">All</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredModules.map((module) => {
                      const selectedInModule = module.permissions.filter((permission) => selectedIds.has(permission.id)).length;
                      return (
                        <tr key={module.name} className="hover:bg-slate-50/60">
                          <td className="px-4 py-3">
                            <p className="text-[11px] font-semibold capitalize text-slate-800">{prettify(module.name)}</p>
                            <p className="mt-0.5 text-[9px] text-slate-500">{selectedInModule} of {module.permissions.length} selected</p>
                          </td>
                          {actionColumns.map((action) => {
                            const permission = module.permissions.find((item) => getPermissionAction(item) === action);
                            return (
                              <td key={action} className="px-2 py-3 text-center">
                                {permission ? (
                                  <input type="checkbox" aria-label={`${prettify(module.name)} ${actionLabel(action)}`} checked={selectedIds.has(permission.id)} onChange={(event) => togglePermission(permission.id, event.target.checked)} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" />
                                ) : <span className="text-slate-300">—</span>}
                              </td>
                            );
                          })}
                          <td className="px-3 py-3 text-center">
                            <input type="checkbox" aria-label={`Select all ${prettify(module.name)} permissions`} checked={module.permissions.length > 0 && selectedInModule === module.permissions.length} onChange={(event) => toggleModule(module, event.target.checked)} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {!filteredModules.length && <p className="px-4 py-8 text-center text-xs text-slate-500">No matching modules or permissions.</p>}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                <HugeiconsIcon icon={LockKeyIcon} size={24} className="text-slate-400" />
                <p className="mt-2 text-xs font-semibold text-slate-700">Permission catalog unavailable</p>
                <p className="mt-1 max-w-md text-[10px] leading-4 text-slate-500">{permissionLoadError ? "The permission catalog request failed. Check your permissions.read access and API availability, then reload this page." : "The API returned no permissions. Check your backend permission records before creating a role."}</p>
              </div>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-3 xl:sticky xl:top-4">
          <section className="rounded-[6px] border border-header-muted bg-white p-4">
            <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-emerald-50 text-emerald-700"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={17} /></span><div><h3 className="text-xs font-semibold text-slate-900">Role summary</h3><p className="text-[9px] text-slate-500">Live configuration preview</p></div></div>
            <div className="mt-4 space-y-3">
              <div><p className="text-[9px] uppercase tracking-wide text-slate-400">Role name</p><p className="mt-1 break-words text-sm font-semibold text-slate-900">{name || "New role"}</p></div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{enabledModules}</p><p className="text-[9px] text-slate-500">Modules</p></div>
                <div className="rounded-[6px] bg-slate-50 p-2.5"><p className="text-lg font-semibold text-slate-900">{selectedCount}</p><p className="text-[9px] text-slate-500">Permissions</p></div>
              </div>
            </div>
          </section>
          <section className="rounded-[6px] border border-header-muted bg-white p-4">
            <div className="flex items-center gap-2"><HugeiconsIcon icon={LockKeyIcon} size={16} className="text-slate-500" /><h3 className="text-xs font-semibold text-slate-900">Access control guidance</h3></div>
            <ul className="mt-3 space-y-2 text-[10px] leading-4 text-slate-600">
              <li>• Grant only the access required for the role's responsibilities.</li>
              <li>• Avoid Delete and Manage permissions unless necessary.</li>
              <li>• Review all selected permissions before creating the role.</li>
            </ul>
          </section>
        </aside>

        {error && <p role="alert" className="rounded-[6px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 xl:col-span-2">{error}</p>}
        <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border border-header-muted bg-white/95 px-4 py-3 backdrop-blur xl:col-span-2">
          <p className="text-[10px] text-slate-500">The role will be created under your current account's authorized scope.</p>
          <div className="flex gap-2">
            <Link href="/admin/roles-permissions" className="inline-flex h-8 items-center rounded-[6px] border border-header-muted px-4 text-xs font-semibold text-slate-700">Cancel</Link>
            <button type="submit" disabled={saving || modules.length === 0 || !selectedCount} className="inline-flex h-8 items-center gap-2 rounded-[6px] bg-primary-light px-4 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
              <HugeiconsIcon icon={Shield02Icon} size={15} />{saving ? "Creating..." : "Create Role"}
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}
