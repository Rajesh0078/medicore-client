import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Edit02Icon, Shield02Icon, UserGroupIcon, Calendar03Icon, Layers01Icon } from "@hugeicons/core-free-icons";

const prettify = (value = "") =>
  String(value).replaceAll("_", " ").replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const formatDate = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" : new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(date);
};

export default function RoleDetailsView({ role, allPermissions = {} }) {
  const grantedByModule = role.permissions || {};
  const grantedCount = Object.values(grantedByModule).reduce(
    (total, permissions) => total + (Array.isArray(permissions) ? permissions.length : 0), 0,
  );
  const modules = Object.entries(allPermissions || {}).map(([name, permissions]) => ({
    name,
    permissions: Array.isArray(permissions) ? permissions : [],
    granted: grantedByModule[name] || [],
  }));
  const enabledModules = modules.filter((module) => module.granted.length > 0).length;

  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <Link href="/admin/roles-permissions" className="hover:text-primary">Roles &amp; Permissions</Link>
          <span>/</span><span className="font-semibold text-slate-800">View role</span>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/roles-permissions" className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"><HugeiconsIcon icon={ArrowLeft01Icon} size={15} />Back to roles</Link>
          <Link href={`/admin/roles-permissions/edit/${role.id}`} className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-primary-light px-3 text-xs font-semibold text-white hover:opacity-90"><HugeiconsIcon icon={Edit02Icon} size={15} />Edit role</Link>
        </div>
      </div>

      <section className="flex flex-wrap items-start justify-between gap-3 rounded-[6px] border border-header-muted bg-white p-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-blue-50 text-blue-700"><HugeiconsIcon icon={Shield02Icon} size={23} /></span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-semibold capitalize text-slate-900">{prettify(role.name)}</h1>
              <span className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold ${role.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{role.is_active ? "Active" : "Inactive"}</span>
              <span className="rounded-[5px] bg-sky-50 px-2 py-1 text-[9px] font-semibold text-sky-700">{role.organization_id == null ? "Platform" : "Organization"} scope</span>
            </div>
            <p className="mt-1 max-w-3xl text-xs text-slate-600">{role.description || "No description provided."}</p>
            <p className="mt-1 text-[10px] text-slate-400">Role ID: {role.id}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Assigned permissions", value: grantedCount, icon: Shield02Icon },
          { label: "Modules enabled", value: enabledModules, icon: Layers01Icon },
          { label: "Assigned users", value: role.assigned_users_count ?? role.user_count ?? "—", icon: UserGroupIcon },
          { label: "Last updated", value: formatDate(role.updated_at), icon: Calendar03Icon },
        ].map((item) => (
          <div key={item.label} className="flex min-w-0 items-center gap-3 rounded-[6px] border border-header-muted bg-white p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-700"><HugeiconsIcon icon={item.icon} size={18} /></span>
            <div className="min-w-0"><p className="text-[10px] text-slate-500">{item.label}</p><p className="mt-1 truncate text-sm font-semibold text-slate-900">{item.value}</p></div>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="border-b border-header-muted px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">Assigned permissions</h2>
          <p className="mt-1 text-[10px] text-slate-500">Read-only view of the permissions returned by the roles API.</p>
        </div>
        {modules.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-slate-50"><tr><th className="px-4 py-3 text-[10px] font-semibold text-slate-600">Module</th><th className="px-4 py-3 text-[10px] font-semibold text-slate-600">Granted permissions</th><th className="px-4 py-3 text-right text-[10px] font-semibold text-slate-600">Assigned</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {modules.map((module) => (
                  <tr key={module.name}>
                    <td className="px-4 py-3 text-[11px] font-semibold capitalize text-slate-800">{prettify(module.name)}</td>
                    <td className="px-4 py-3"><div className="flex flex-wrap gap-1.5">{module.granted.length ? module.granted.map((permission) => <span key={permission.id} className="rounded-[4px] border border-emerald-100 bg-emerald-50 px-2 py-1 text-[9px] font-medium text-emerald-800">{prettify(permission.code)}</span>) : <span className="text-[10px] text-slate-400">No permissions assigned</span>}</div></td>
                    <td className="px-4 py-3 text-right text-[10px] tabular-nums text-slate-600">{module.granted.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="px-4 py-10 text-center text-xs text-slate-500">Permission catalog is unavailable.</p>}
      </section>

      <section className="rounded-[6px] border border-header-muted bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-900">Role metadata</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div><p className="text-[10px] text-slate-500">Created on</p><p className="mt-1 text-xs font-medium text-slate-800">{formatDate(role.created_at)}</p></div>
          <div><p className="text-[10px] text-slate-500">Last updated</p><p className="mt-1 text-xs font-medium text-slate-800">{formatDate(role.updated_at)}</p></div>
          <div><p className="text-[10px] text-slate-500">Created by</p><p className="mt-1 text-xs font-medium text-slate-800">{role.created_by ?? "Not provided by API"}</p></div>
          <div><p className="text-[10px] text-slate-500">System generated</p><p className="mt-1 text-xs font-medium text-slate-800">{role.system_generated ? "Yes" : "No"}</p></div>
        </div>
      </section>
    </main>
  );
}
