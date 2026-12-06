"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Building02Icon, CheckmarkCircle02Icon, Clock01Icon, CancelCircleIcon, CorporateIcon, ArrowRight03Icon } from "@hugeicons/core-free-icons";

const tabs = [
  ["overview", "Overview"], ["details", "Details"], ["users", "Users"],
  ["facilities", "Facilities"], ["departments", "Departments"],
  ["subscription", "Subscription"], ["settings", "Settings"],
  ["activity", "Activity"], ["audit-logs", "Audit Logs"],
  ["documents", "Documents"], ["integrations", "Integrations"],
];

const value = (obj, ...keys) => {
  for (const key of keys) {
    const found = key.split(".").reduce((v, part) => v?.[part], obj);
    if (found !== undefined && found !== null && found !== "") return found;
  }
  return null;
};
const label = (v) => v ? String(v).replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "—";
const date = (v) => {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? String(v) : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(d);
};
const status = (org) => {
  const raw = String(value(org, "status", "organization_status") ?? (org.is_active ? "active" : "unknown")).toLowerCase();
  if (["active", "approved", "enabled"].includes(raw)) return "Active";
  if (["suspended", "inactive", "disabled"].includes(raw)) return "Inactive";
  if (["pending", "under_review"].includes(raw)) return "Pending";
  return label(raw);
};
const Panel = ({ title, action, children, className = "" }) => (
  <section className={`min-w-0 rounded-[6px] border border-header-muted bg-white ${className}`}>
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-header-muted px-4">
      <h2 className="border-l-[3px] border-primary-light pl-2.5 text-xs font-bold uppercase tracking-wide text-slate-700">{title}</h2>
      {action}
    </div>
    <div className="p-3.5">{children}</div>
  </section>
);
const Empty = ({ title, detail }) => <div className="py-8 text-center"><p className="text-xs font-semibold text-slate-700">{title}</p><p className="mt-1 text-[11px] text-slate-500">{detail}</p></div>;

export default function OrganizationWorkspace({ organization }) {
  const search = useSearchParams();
  const activeTab = search.get("tab") || "overview";
  const orgName = value(organization, "display_name", "name", "legal_name") || "Organization";
  const code = value(organization, "organization_code", "code", "slug") || "—";
  const facilities = value(organization, "facilities", "facility_list");
  const users = value(organization, "users", "members");
  const departments = value(organization, "departments");
  const subscription = value(organization, "subscription", "current_subscription");
  const facilityCount = value(organization, "facility_count", "facilities_count") ?? (Array.isArray(facilities) ? facilities.length : null);
  const userCount = value(organization, "user_count", "users_count", "member_count") ?? (Array.isArray(users) ? users.length : null);
  const departmentCount = value(organization, "department_count", "departments_count") ?? (Array.isArray(departments) ? departments.length : null);
  const planName = value(subscription, "plan.name", "plan_name", "name") ?? value(organization, "subscription_plan.name", "subscription_plan_name") ?? "Not assigned";
  const orgStatus = status(organization);
  const statusClass = orgStatus === "Active" ? "bg-emerald-50 text-emerald-800" : orgStatus === "Pending" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-700";

  const stats = [
    { title: "Users", count: userCount, note: "Organization accounts", icon: CorporateIcon, tone: "bg-blue-50 text-blue-700", accent: "border-l-blue-500" },
    { title: "Facilities", count: facilityCount, note: "Registered facilities", icon: Building02Icon, tone: "bg-indigo-50 text-indigo-700", accent: "border-l-indigo-500" },
    { title: "Departments", count: departmentCount, note: "Organization departments", icon: Building02Icon, tone: "bg-amber-50 text-amber-700", accent: "border-l-amber-500" },
    { title: "Subscription", count: planName, note: value(subscription, "end_date", "expires_at") ? `Expires ${date(value(subscription, "end_date", "expires_at"))}` : "Current plan", icon: CheckmarkCircle02Icon, tone: "bg-emerald-50 text-emerald-700", accent: "border-l-emerald-500" },
  ];
  const detailRows = [
    ["Organization code", code], ["Legal name", value(organization, "legal_name")],
    ["Organization type", label(value(organization, "organization_category"))],
    ["Legal entity", label(value(organization, "legal_entity_type"))],
    ["Email", value(organization, "email", "primary_email")],
    ["Phone", value(organization, "phone", "primary_phone")],
    ["Country", value(organization, "country", "country_of_incorporation")],
    ["Website", value(organization, "website")],
    ["Created", date(value(organization, "created_at", "created_on"))],
  ];
  const list = activeTab === "facilities" ? facilities : activeTab === "users" ? users : activeTab === "departments" ? departments : null;

  return (
    <div className="min-h-screen bg-slate-100">
      <section className="bg-primary-gradient px-4 pb-5 pt-20 text-white sm:px-6 xl:pt-20">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/admin/organizations" aria-label="Back to organizations" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-header-border bg-header-glass text-white hover:bg-header-glass-hover"><span aria-hidden="true">←</span></Link>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-white/30 bg-white/10"><HugeiconsIcon icon={CorporateIcon} size={26} /></div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2"><h1 className="truncate text-lg font-semibold">{orgName}</h1><span className={`rounded-[6px] px-2 py-1 text-[10px] font-semibold ${statusClass}`}>{orgStatus}</span></div>
              <p className="mt-1 text-[11px] text-blue-100">{code} <span className="mx-1.5">•</span> {label(value(organization, "organization_category"))} <span className="mx-1.5">•</span> Since {date(value(organization, "created_at", "created_on"))}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pl-12 sm:pl-0">
            <Link href={`/organizations/${encodeURIComponent(code)}?tab=details`} className="flex h-9 items-center rounded-[6px] border border-header-border bg-header-glass px-3 text-xs font-medium text-white hover:bg-header-glass-hover">Edit Organization</Link>
            <Link href={`/organizations/${encodeURIComponent(code)}?tab=subscription`} className="flex h-9 items-center rounded-[6px] border border-header-border bg-white px-3 text-xs font-semibold text-primary">Manage Subscription</Link>
          </div>
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 px-3 py-4 sm:px-5">
        <nav aria-label="Organization sections" className="flex gap-1 overflow-x-auto rounded-[6px] border border-header-muted bg-white p-1">
          {tabs.map(([key, title]) => <Link key={key} href={key === "overview" ? `/organizations/${encodeURIComponent(code)}` : `/organizations/${encodeURIComponent(code)}?tab=${key}`} aria-current={activeTab === key ? "page" : undefined} className={`shrink-0 rounded-[6px] px-3 py-2 text-[11px] font-semibold transition-colors ${activeTab === key ? "bg-primary-light text-white" : "text-slate-700 hover:bg-slate-100"}`}>{title}</Link>)}
        </nav>

        {activeTab === "overview" ? <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => <section key={item.title} className={`flex min-h-[92px] items-center justify-between gap-3 rounded-[6px] border border-header-muted border-l-[3px] bg-white px-4 py-3 ${item.accent}`}><div className="min-w-0"><p className="text-xs font-semibold text-slate-700">{item.title}</p><p className="mt-1 truncate text-xl font-semibold text-slate-900">{item.count ?? "—"}</p><p className="mt-1 text-[10px] text-slate-500">{item.note}</p></div><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] ${item.tone}`}><HugeiconsIcon icon={item.icon} size={22} /></span></section>)}
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
            <Panel title="Organization details" className="xl:col-span-4" action={<Link href={`/organizations/${encodeURIComponent(code)}?tab=details`} className="text-[11px] font-semibold text-primary-light">View details →</Link>}>
              <dl className="divide-y divide-slate-100">{detailRows.slice(0, 7).map(([k, v]) => <div key={k} className="grid grid-cols-[minmax(105px,0.8fr)_minmax(0,1.2fr)] gap-2 py-2 first:pt-0 last:pb-0"><dt className="text-[11px] text-slate-500">{k}</dt><dd className="break-words text-[11px] font-medium text-slate-800">{v || "—"}</dd></div>)}</dl>
            </Panel>
            <Panel title={`Facilities (${facilityCount ?? "—"})`} className="xl:col-span-5" action={<Link href={`/organizations/${encodeURIComponent(code)}?tab=facilities`} className="text-[11px] font-semibold text-primary-light">View all →</Link>}>
              {Array.isArray(facilities) && facilities.length ? <div className="divide-y divide-slate-100">{facilities.slice(0, 5).map((facility, i) => <div key={value(facility, "id", "facility_id") ?? i} className="flex items-center justify-between gap-2 py-2 first:pt-0"><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-800">{value(facility, "name", "display_name") || "Unnamed facility"}</p><p className="mt-0.5 text-[10px] text-slate-500">{label(value(facility, "facility_type", "type"))}</p></div><span className="shrink-0 rounded-[6px] bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800">{label(value(facility, "status"))}</span></div>)}</div> : <Empty title="Facility information unavailable" detail="The current organization API response does not include facility records." />}
            </Panel>
            <Panel title="Subscription" className="xl:col-span-3" action={<Link href={`/organizations/${encodeURIComponent(code)}?tab=subscription`} className="text-[11px] font-semibold text-primary-light">Manage →</Link>}>
              <p className="text-base font-semibold text-slate-900">{planName}</p>
              <dl className="mt-3 space-y-2 text-[11px]"><div className="flex justify-between gap-2"><dt className="text-slate-500">Start date</dt><dd className="font-medium text-slate-800">{date(value(subscription, "start_date", "starts_at"))}</dd></div><div className="flex justify-between gap-2"><dt className="text-slate-500">End date</dt><dd className="font-medium text-slate-800">{date(value(subscription, "end_date", "expires_at"))}</dd></div><div className="flex justify-between gap-2"><dt className="text-slate-500">Status</dt><dd className="font-medium text-slate-800">{label(value(subscription, "status"))}</dd></div></dl>
            </Panel>
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
            <Panel title="Recent activity" className="xl:col-span-8"><Empty title="No activity data available" detail="Organization activity will appear here when the activity API is available." /></Panel>
            <Panel title="Quick actions" className="xl:col-span-4"><div className="grid grid-cols-2 gap-2"><Link href={`/organizations/${encodeURIComponent(code)}?tab=users`} className="rounded-[6px] border border-blue-100 bg-blue-50 px-3 py-4 text-center text-xs font-semibold text-blue-800">View users</Link><Link href={`/organizations/${encodeURIComponent(code)}?tab=facilities`} className="rounded-[6px] border border-indigo-100 bg-indigo-50 px-3 py-4 text-center text-xs font-semibold text-indigo-800">View facilities</Link><Link href={`/organizations/${encodeURIComponent(code)}?tab=subscription`} className="rounded-[6px] border border-emerald-100 bg-emerald-50 px-3 py-4 text-center text-xs font-semibold text-emerald-800">Subscription</Link><Link href={`/organizations/${encodeURIComponent(code)}?tab=audit-logs`} className="rounded-[6px] border border-amber-100 bg-amber-50 px-3 py-4 text-center text-xs font-semibold text-amber-800">Audit logs</Link></div></Panel>
          </div>
        </> : <Panel title={tabs.find(([key]) => key === activeTab)?.[1] || "Organization"}><>
          {activeTab === "details" ? <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-3">{detailRows.map(([k, v]) => <div key={k} className="border-b border-slate-100 py-3"><dt className="text-[11px] text-slate-500">{k}</dt><dd className="mt-1 text-xs font-medium text-slate-800">{v || "—"}</dd></div>)}</dl>
          : Array.isArray(list) && list.length ? <div className="divide-y divide-slate-100">{list.map((entry, i) => <div key={value(entry, "id", "user_id", "facility_id") ?? i} className="flex items-center justify-between gap-3 py-3"><div><p className="text-xs font-semibold text-slate-800">{value(entry, "name", "display_name", "full_name", "email") || "Record"}</p><p className="mt-1 text-[11px] text-slate-500">{label(value(entry, "facility_type", "role", "status"))}</p></div><span className="text-[10px] text-slate-500">{value(entry, "email", "code") || ""}</span></div>)}</div>
          : <Empty title={`${tabs.find(([key]) => key === activeTab)?.[1] || "Section"} data is not available yet`} detail="This section is ready for its organization-scoped API integration. No placeholder records are being displayed." />}
        </></Panel>}
      </main>
    </div>
  );
}
