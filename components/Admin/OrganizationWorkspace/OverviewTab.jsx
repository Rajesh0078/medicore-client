import React from "react";
import Link from "next/link";
import { Panel, EmptyState, MetricCard, StatusPill, value, formatLabel, formatDate } from "./shared";

export default function OverviewTab({ organization, code }) {
  const facilities = value(organization, "facilities", "facility_list");
  const users = value(organization, "users", "members");
  const departments = value(organization, "departments");
  const subscription = value(organization, "subscription", "current_subscription");
  const plan = value(subscription, "plan.name", "plan_name", "name") || value(organization, "subscription_plan.name", "subscription_plan_name") || "Not assigned";
  const userCount = value(organization, "user_count", "users_count", "member_count") ?? (Array.isArray(users) ? users.length : null);
  const facilityCount = value(organization, "facility_count", "facilities_count") ?? (Array.isArray(facilities) ? facilities.length : null);
  const departmentCount = value(organization, "department_count", "departments_count") ?? (Array.isArray(departments) ? departments.length : null);
  const details = [["Legal name", value(organization, "legal_name")], ["Organization code", code], ["Organization type", formatLabel(value(organization, "organization_category"))], ["Primary email", value(organization, "email")], ["Phone", value(organization, "phone")], ["Country", value(organization, "country", "country_of_incorporation")]];
  return <div className="space-y-4">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Organization users" count={userCount} note="Registered accounts" />
      <MetricCard label="Facilities" count={facilityCount} note="Healthcare locations" tone="indigo" />
      <MetricCard label="Departments" count={departmentCount} note="Operational units" tone="amber" />
      <MetricCard label="Subscription plan" count={plan} note={value(subscription, "end_date", "expires_at") ? `Expires ${formatDate(value(subscription, "end_date", "expires_at"))}` : "Current plan"} tone="emerald" />
    </div>
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
      <Panel title="Organization profile" className="xl:col-span-4" action={<Link href={`?tab=details`} className="text-[11px] font-semibold text-primary-light">View profile →</Link>}>
        <dl className="divide-y divide-slate-100">{details.map(([key, item]) => <div key={key} className="flex justify-between gap-4 py-2 first:pt-0"><dt className="text-[11px] text-slate-500">{key}</dt><dd className="break-all text-right text-[11px] font-medium text-slate-800">{item || "—"}</dd></div>)}</dl>
      </Panel>
      <Panel title={`Facilities · ${facilityCount ?? "—"}`} className="xl:col-span-5" action={<Link href="?tab=facilities" className="text-[11px] font-semibold text-primary-light">View facilities →</Link>}>
        {Array.isArray(facilities) && facilities.length ? <div className="divide-y divide-slate-100">{facilities.slice(0, 5).map((item, index) => <div key={value(item, "id", "facility_id") ?? index} className="flex items-center justify-between gap-3 py-2"><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-800">{value(item, "name", "display_name") || "Unnamed facility"}</p><p className="mt-1 text-[10px] text-slate-500">{formatLabel(value(item, "facility_type", "type"))}</p></div><StatusPill status={value(item, "status")} /></div>)}</div> : <EmptyState title="Facility records are not available" detail="Facility summaries will appear here when the organization response includes facility data." />}
      </Panel>
      <Panel title="Subscription" className="xl:col-span-3" action={<Link href="?tab=subscription" className="text-[11px] font-semibold text-primary-light">View plan →</Link>}>
        <p className="text-base font-semibold text-slate-900">{plan}</p><dl className="mt-4 space-y-3 text-[11px]"><div className="flex justify-between gap-2"><dt className="text-slate-500">Status</dt><dd className="font-medium text-slate-800">{formatLabel(value(subscription, "status"))}</dd></div><div className="flex justify-between gap-2"><dt className="text-slate-500">Start date</dt><dd className="font-medium text-slate-800">{formatDate(value(subscription, "start_date", "starts_at"))}</dd></div><div className="flex justify-between gap-2"><dt className="text-slate-500">End date</dt><dd className="font-medium text-slate-800">{formatDate(value(subscription, "end_date", "expires_at"))}</dd></div></dl>
      </Panel>
    </div>
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <Panel title="Recent organization activity"><EmptyState title="No activity feed available" detail="Recent administrative events will be displayed here once an organization-scoped activity endpoint is connected." /></Panel>
      <Panel title="Workspace shortcuts"><div className="grid grid-cols-2 gap-2">{[["Users","users"],["Facilities","facilities"],["Departments","departments"],["Audit logs","audit-logs"]].map(([title, tab]) => <Link key={tab} href={`?tab=${tab}`} className="rounded-[6px] border border-header-muted px-3 py-3 text-xs font-semibold text-slate-700 hover:border-primary-light hover:bg-slate-50">{title}<span className="float-right text-primary-light">→</span></Link>)}</div></Panel>
    </div>
  </div>;
}
