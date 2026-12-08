import React from "react";
import Link from "next/link";

const profileFields = [
  ["Full name", "—"],
  ["Email address", "—"],
  ["Phone number", "—"],
  ["Role", "Platform administrator"],
  ["Account status", "—"],
  ["Last sign-in", "—"],
];

const actions = [
  { title: "Account preferences", description: "Manage your workspace and regional preferences.", href: "/admin/settings", label: "Open settings" },
  { title: "Security activity", description: "Review administrative actions and platform audit events.", href: "/admin/audit-logs", label: "View audit logs" },
  { title: "Access management", description: "Review roles and permission configuration.", href: "/admin/roles-permissions", label: "Manage access" },
];

export default function AdminProfilePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5 px-4 pb-8 pt-5 sm:px-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary-light">ACCOUNT MANAGEMENT</p>
          <h1 className="mt-1 text-xl font-semibold text-slate-900">My profile</h1>
          <p className="mt-1 text-xs text-slate-500">View your administrator account information and account-related shortcuts.</p>
        </div>
        <Link href="/admin/settings" className="inline-flex h-9 items-center justify-center rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">Account preferences <span className="ml-2">→</span></Link>
      </div>

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="flex flex-col gap-4 border-b border-header-muted bg-slate-50/70 px-5 py-5 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-lg font-bold text-primary">AD</div>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-slate-900">Administrator account</h2>
            <p className="mt-1 text-[11px] text-slate-500">MediCore platform administration</p>
            <span className="mt-2 inline-flex rounded-[4px] bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-800">Platform administrator</span>
          </div>
          <Link href="/admin/roles-permissions" className="inline-flex h-9 items-center justify-center rounded-[6px] border border-header-muted bg-white px-3 text-[11px] font-semibold text-slate-700 hover:border-primary-light">Review access</Link>
        </div>
        <div className="p-5">
          <div className="mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">Personal information</h3>
            <p className="mt-1 text-[11px] text-slate-500">Account attributes are shown when the authenticated-user profile endpoint is available.</p>
          </div>
          <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
            {profileFields.map(([label, value]) => (
              <div key={label} className="border-b border-slate-100 py-3">
                <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-1 text-xs font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Account actions</h2>
          <p className="mt-1 text-[11px] text-slate-500">Shortcuts to the areas used to manage your administrator account.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {actions.map((action) => (
            <article key={action.title} className="flex min-h-36 flex-col rounded-[6px] border border-header-muted bg-white p-4">
              <h3 className="text-xs font-semibold text-slate-800">{action.title}</h3>
              <p className="mt-2 flex-1 text-[11px] leading-5 text-slate-500">{action.description}</p>
              <Link href={action.href} className="mt-4 inline-flex w-fit items-center text-[11px] font-semibold text-primary-light hover:underline">{action.label} <span className="ml-1">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[6px] border border-amber-200 bg-amber-50/70 px-4 py-3">
        <p className="text-[11px] font-semibold text-amber-900">Profile editing is not enabled yet</p>
        <p className="mt-1 text-[11px] leading-5 text-amber-800">The current frontend does not expose a verified current-user profile or update endpoint. Personal fields are intentionally not populated with guessed data. Connect the authenticated-user API before enabling profile edits or password changes.</p>
      </section>
    </div>
  );
}
