import React from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const formatDate = (value) => {
  if (!value) return "Never";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

const displayValue = (value) =>
  value === null || value === undefined || value === "" ? "—" : value;

const actions = [
  { title: "Account preferences", description: "Manage your workspace and regional preferences.", href: "/admin/settings", label: "Open settings" },
  { title: "Security activity", description: "Review administrative actions and platform audit events.", href: "/admin/audit-logs", label: "View audit logs" },
  { title: "Access management", description: "Review roles and permission configuration.", href: "/admin/roles-permissions", label: "Manage access" },
];

async function getCurrentProfile() {
  try {
    const response = await apiFetch(apiRoutes["get-current-profile"]);
    return { profile: response?.data ?? null, error: null };
  } catch (error) {
    console.error("Unable to load current administrator profile:", error);
    return {
      profile: null,
      error: error?.status === 401
        ? "Your session has expired. Sign in again to view your profile."
        : error?.status === 403
          ? "Your account is not permitted to view this profile."
          : "We couldn't load your profile right now. Please refresh the page and try again.",
    };
  }
}

function ProfileField({ label, value }) {
  return (
    <div className="min-w-0 border-b border-slate-100 py-3">
      <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-xs font-medium text-slate-800">{displayValue(value)}</dd>
    </div>
  );
}

export default async function AdminProfilePage() {
  const { profile, error } = await getCurrentProfile();
  const roles = profile?.roles ?? [];
  const initials = profile
    ? `${profile.first_name?.[0] ?? ""}${profile.last_name?.[0] ?? ""}`.toUpperCase()
    : "—";

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5 px-4 pb-8 pt-5 sm:px-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary-light">ACCOUNT MANAGEMENT</p>
          <h1 className="mt-1 text-xl font-semibold text-slate-900">My profile</h1>
          <p className="mt-1 text-xs text-slate-500">Your authenticated MediCore administrator account information.</p>
        </div>
        <Link href="/admin/settings" className="inline-flex h-9 items-center justify-center rounded-[6px] border border-header-muted bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">Account preferences <span className="ml-2">→</span></Link>
      </div>

      {error && (
        <section role="alert" className="rounded-[6px] border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-xs font-semibold text-red-800">Profile unavailable</p>
          <p className="mt-1 text-[11px] leading-5 text-red-700">{error}</p>
        </section>
      )}

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="flex flex-col gap-4 border-b border-header-muted bg-slate-50/70 px-5 py-5 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-lg font-bold text-primary">{initials}</div>
          <div className="min-w-0 flex-1">
            <h2 className="break-words text-sm font-semibold text-slate-900">{profile?.full_name ?? "Administrator account"}</h2>
            <p className="mt-1 break-all text-[11px] text-slate-500">{profile?.email ?? "Authenticated account details"}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {roles.length ? roles.map((role) => (
                <span key={role} className="inline-flex rounded-[4px] bg-blue-50 px-2 py-1 text-[10px] font-semibold capitalize text-blue-800">{role.replaceAll("_", " ")}</span>
              )) : <span className="inline-flex rounded-[4px] bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">No active roles</span>}
            </div>
          </div>
          <span className={`inline-flex w-fit rounded-[4px] px-2.5 py-1 text-[10px] font-semibold ${profile?.is_active ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {profile ? (profile.is_active ? "Active account" : "Inactive account") : "Profile not loaded"}
          </span>
        </div>

        <div className="p-5">
          <div className="mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">Personal information</h3>
            <p className="mt-1 text-[11px] text-slate-500">Information retrieved securely for the currently authenticated user.</p>
          </div>
          <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
            <ProfileField label="First name" value={profile?.first_name} />
            <ProfileField label="Last name" value={profile?.last_name} />
            <ProfileField label="Email address" value={profile?.email} />
            <ProfileField label="Phone number" value={profile?.phone} />
            <ProfileField label="User ID" value={profile?.id} />
            <ProfileField label="Organization ID" value={profile?.organization_id} />
            <ProfileField label="Account verification" value={profile ? (profile.is_verified ? "Verified" : "Not verified") : null} />
            <ProfileField label="Last sign-in" value={profile ? formatDate(profile.last_login_at) : null} />
            <ProfileField label="Account created" value={profile ? formatDate(profile.created_at) : null} />
            <ProfileField label="Last updated" value={profile ? formatDate(profile.updated_at) : null} />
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
    </div>
  );
}
