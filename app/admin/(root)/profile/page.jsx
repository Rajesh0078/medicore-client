import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api/apiFetch";
import { apiRoutes } from "@/lib/api/apiRoutes";

const formatDate = (value) => {
  if (!value) return "Not recorded";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const displayValue = (value) =>
  value === null || value === undefined || value === "" ? "Not provided" : value;

const initialsFor = (profile) =>
  `${profile?.first_name?.[0] ?? ""}${profile?.last_name?.[0] ?? ""}`.toUpperCase() || "MC";

async function getCurrentProfile() {
  try {
    const response = await apiFetch(apiRoutes["get-current-profile"]);
    if (!response?.data) {
      return { profile: null, error: "The profile service returned an empty response. Please try again." };
    }
    return { profile: response.data, error: null };
  } catch (error) {
    console.error("Unable to load current administrator profile:", error);
    return {
      profile: null,
      error: error?.status === 401
        ? "Your session has expired. Sign in again to view your account."
        : error?.status === 403
          ? "Your account is not permitted to access this profile."
          : "We couldn't retrieve your account information. Please try again shortly.",
    };
  }
}

function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {eyebrow && <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">{eyebrow}</p>}
        <h2 className="mt-1 text-[13px] font-semibold text-slate-900">{title}</h2>
        {description && <p className="mt-1 text-[11px] leading-5 text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function DataField({ label, value, hint }) {
  return (
    <div className="min-w-0 border-b border-slate-100 py-3 last:border-0">
      <dt className="text-[10px] font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-xs font-semibold text-slate-800">{displayValue(value)}</dd>
      {hint && <p className="mt-1 text-[10px] text-slate-400">{hint}</p>}
    </div>
  );
}

function StatusPill({ tone = "neutral", children }) {
  const tones = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    danger: "border-rose-200 bg-rose-50 text-rose-700",
    neutral: "border-slate-200 bg-slate-50 text-slate-600",
    info: "border-blue-200 bg-blue-50 text-blue-700",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[10px] font-semibold ${tones[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children}</span>;
}

const quickLinks = [
  { title: "Security activity", description: "Review sign-ins and administrative events associated with your account.", href: "/admin/login-activity", link: "Review activity", icon: "↗" },
  { title: "Roles & permissions", description: "Understand the access assigned to your administrator account.", href: "/admin/roles-permissions", link: "View access", icon: "⌘" },
  { title: "Account preferences", description: "Manage available workspace and regional preferences.", href: "/admin/settings", link: "Open preferences", icon: "⚙" },
];

async function AdminProfileContent() {
  const { profile, error } = await getCurrentProfile();
  const roles = Array.isArray(profile?.roles) ? profile.roles : [];
  const active = profile?.is_active === true;
  const verified = profile?.is_verified === true;
  const fullName = profile?.full_name || [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || "Administrator";
  const initials = initialsFor(profile);

  return (
    <main className="mx-auto w-full max-w-[1480px] space-y-5 px-4 pb-10 pt-5 sm:px-6 lg:space-y-6">
      <div className="flex flex-col gap-3 border-b border-header-muted pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-primary-light">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-light" />
            Account centre <span className="text-slate-300">/</span> Personal profile
          </div>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">My profile</h1>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">Manage your administrator identity, review account standing and understand your access across MediCore.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/login-activity" className="inline-flex h-9 items-center rounded-[6px] border border-header-muted bg-white px-3 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50">View sign-in activity <span className="ml-2">↗</span></Link>
          <Link href="/admin/settings" className="inline-flex h-9 items-center rounded-[6px] border border-blue-200 bg-blue-50 px-3 text-[11px] font-semibold text-primary-light transition hover:bg-blue-100">Account preferences <span className="ml-2">→</span></Link>
        </div>
      </div>

      {error && (
        <section role="alert" className="flex gap-3 rounded-[6px] border border-rose-200 bg-rose-50 px-4 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700">!</span>
          <div><p className="text-xs font-semibold text-rose-800">Profile unavailable</p><p className="mt-1 text-[11px] leading-5 text-rose-700">{error}</p></div>
        </section>
      )}

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="relative overflow-hidden bg-[#071d49] px-5 py-6 text-white sm:px-7 sm:py-7">
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-white/10" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xl font-bold tracking-wide text-white">{initials}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-200">MediCore administrator</p>
              <h2 className="mt-1 break-words text-lg font-semibold tracking-tight sm:text-xl">{fullName}</h2>
              <p className="mt-1 break-all text-xs text-blue-100/80">{profile?.email ?? "Email address unavailable"}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <StatusPill tone={profile ? (active ? "success" : "danger") : "neutral"}>{profile ? (active ? "Account active" : "Account inactive") : "Status unavailable"}</StatusPill>
                <StatusPill tone={profile ? (verified ? "success" : "warning") : "neutral"}>{profile ? (verified ? "Identity verified" : "Verification pending") : "Verification unavailable"}</StatusPill>
                <StatusPill tone="info">{roles.length} active {roles.length === 1 ? "role" : "roles"}</StatusPill>
              </div>
            </div>
            <div className="border-t border-white/15 pt-4 sm:min-w-[180px] sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-blue-200">Account reference</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">MC-{profile?.id ?? "—"}</p>
              <p className="mt-1 text-[10px] text-blue-100/70">User ID: {displayValue(profile?.id)}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 divide-y divide-slate-100 bg-slate-50/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-5 py-3.5"><p className="text-[10px] text-slate-500">Organization reference</p><p className="mt-1 text-xs font-semibold text-slate-800">{displayValue(profile?.organization_id)}</p></div>
          <div className="px-5 py-3.5"><p className="text-[10px] text-slate-500">Last successful sign-in</p><p className="mt-1 text-xs font-semibold text-slate-800">{formatDate(profile?.last_login_at)}</p></div>
          <div className="px-5 py-3.5"><p className="text-[10px] text-slate-500">Member since</p><p className="mt-1 text-xs font-semibold text-slate-800">{formatDate(profile?.created_at)}</p></div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <SectionHeading eyebrow="Identity" title="Personal information" description="Core identity and contact information associated with your authenticated account." />
            <dl className="grid grid-cols-1 gap-x-8 px-5 sm:grid-cols-2">
              <DataField label="First name" value={profile?.first_name} />
              <DataField label="Last name" value={profile?.last_name} />
              <DataField label="Primary email" value={profile?.email} hint="Used as your account identifier" />
              <DataField label="Contact number" value={profile?.phone} />
              <DataField label="User ID" value={profile?.id} />
              <DataField label="Organization ID" value={profile?.organization_id} hint="Organization association from your account" />
            </dl>
          </section>

          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <SectionHeading eyebrow="Authorization" title="Role assignments" description="Active roles currently associated with your account." action={<Link href="/admin/roles-permissions" className="text-[10px] font-semibold text-primary-light hover:underline">View role management ↗</Link>} />
            <div className="p-5">
              {roles.length ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {roles.map((role) => (
                    <div key={role} className="flex items-center gap-3 rounded-[6px] border border-slate-200 bg-slate-50/70 px-3 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-blue-100 bg-blue-50 text-xs font-bold text-primary-light">R</span>
                      <div className="min-w-0 flex-1"><p className="break-words text-xs font-semibold capitalize text-slate-800">{role.replaceAll("_", " ")}</p><p className="mt-0.5 text-[10px] text-slate-500">Active role assignment</p></div>
                      <StatusPill tone="success">Active</StatusPill>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[6px] border border-dashed border-slate-200 px-4 py-6 text-center">
                  <p className="text-xs font-semibold text-slate-700">{profile ? "No active roles assigned" : "Role information unavailable"}</p>
                  <p className="mt-1 text-[10px] text-slate-500">Role assignments will appear here when available for this account.</p>
                </div>
              )}
              <p className="mt-3 text-[10px] leading-5 text-slate-400">This view lists role names returned by the profile service. Detailed permission grants are managed separately.</p>
            </div>
          </section>

          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <SectionHeading eyebrow="Account lifecycle" title="Account history" description="Key timestamps recorded by the MediCore identity service." />
            <div className="grid grid-cols-1 gap-x-8 px-5 sm:grid-cols-2">
              <DataField label="Account created" value={formatDate(profile?.created_at)} />
              <DataField label="Last profile update" value={formatDate(profile?.updated_at)} />
              <DataField label="Last successful sign-in" value={formatDate(profile?.last_login_at)} />
              <DataField label="Verification status" value={profile ? (verified ? "Verified" : "Pending verification") : null} />
            </div>
          </section>
        </div>

        <aside className="space-y-5 xl:col-span-4">
          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <SectionHeading eyebrow="Account assurance" title="Security & status" />
            <div className="space-y-4 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-emerald-50 text-sm text-emerald-700">✓</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-slate-800">Account status</p><p className="mt-1 text-[10px] leading-5 text-slate-500">{profile ? (active ? "Your account is currently enabled." : "Your account is currently disabled.") : "Account status could not be retrieved."}</p></div>
                <StatusPill tone={profile ? (active ? "success" : "danger") : "neutral"}>{profile ? (active ? "Active" : "Inactive") : "Unknown"}</StatusPill>
              </div>
              <div className="h-px bg-slate-100" />
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-blue-50 text-sm text-blue-700">✓</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-slate-800">Email verification</p><p className="mt-1 text-[10px] leading-5 text-slate-500">{profile ? (verified ? "Your account is marked as verified." : "Your account is not yet marked as verified.") : "Verification status could not be retrieved."}</p></div>
                <StatusPill tone={profile ? (verified ? "success" : "warning") : "neutral"}>{profile ? (verified ? "Verified" : "Pending") : "Unknown"}</StatusPill>
              </div>
              <div className="h-px bg-slate-100" />
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-slate-100 text-sm text-slate-600">◷</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-slate-800">Last sign-in</p><p className="mt-1 text-[10px] leading-5 text-slate-500">{formatDate(profile?.last_login_at)}</p></div>
              </div>
              <Link href="/admin/login-activity" className="inline-flex h-9 w-full items-center justify-center rounded-[6px] border border-header-muted bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50">Review sign-in history <span className="ml-2">↗</span></Link>
            </div>
          </section>

          <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
            <SectionHeading eyebrow="Workspace" title="Account shortcuts" description="Quick access to related administration areas." />
            <div className="divide-y divide-slate-100">
              {quickLinks.map((item) => (
                <Link key={item.title} href={item.href} className="group flex gap-3 px-4 py-3.5 transition hover:bg-slate-50">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-slate-200 bg-white text-xs font-semibold text-slate-500 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-primary-light">{item.icon}</span>
                  <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-800">{item.title}</span><span className="mt-1 block text-[10px] leading-4 text-slate-500">{item.description}</span><span className="mt-2 inline-flex text-[10px] font-semibold text-primary-light">{item.link} →</span></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-[6px] border border-blue-100 bg-blue-50/60 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-blue-800">Need assistance?</p>
            <p className="mt-2 text-[11px] leading-5 text-slate-600">If your identity details or role assignments are incorrect, contact your MediCore platform administrator.</p>
          </section>
        </aside>
      </div>

      <p className="text-center text-[10px] text-slate-400">Profile information is provided by the authenticated account service. Fields not maintained by the service are shown as not provided.</p>
    </main>
  );
}


export default function AdminProfilePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-[1480px] space-y-5 px-4 pb-10 pt-5 sm:px-6">
          <div className="h-20 animate-pulse rounded-[6px] bg-slate-100" />
          <div className="h-48 animate-pulse rounded-[6px] bg-slate-100" />
          <div className="h-96 animate-pulse rounded-[6px] bg-slate-100" />
        </main>
      }
    >
      <AdminProfileContent />
    </Suspense>
  );
}
