import React from "react";
import { DataTable, MetricCard, PageIntro, Panel, StatusPill, value, formatLabel } from "./shared";

export default function UsersTab({ organization }) {
  const source = value(organization, "users", "members");
  const rows = Array.isArray(source) ? source : [];
  const active = rows.filter((item) => value(item, "is_active", "active") === true || String(value(item, "status") || "").toLowerCase() === "active").length;
  return <div className="space-y-4">
    <PageIntro title="Users and access" description="Review organization members, their assigned roles, facility access and account status. User provisioning and permission changes should be handled through the organization user management workflow." />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><MetricCard label="Total users" count={value(organization,"user_count","users_count","member_count") ?? (Array.isArray(source) ? rows.length : null)} note="Organization accounts" /><MetricCard label="Active users" count={Array.isArray(source) ? active : null} note="Based on loaded records" tone="emerald" /><MetricCard label="Roles represented" count={Array.isArray(source) ? new Set(rows.map((item)=>value(item,"role.name","role_name","role")).filter(Boolean)).size : null} note="Distinct role labels in loaded records" tone="indigo" /></div>
    <Panel title="Organization user directory"><DataTable rows={rows} emptyTitle="User directory is not available" emptyDetail="No user records were included in the organization response. Connect the organization users endpoint to show members here." columns={[{label:"User",render:(row)=><div><p className="font-semibold text-slate-800">{value(row,"full_name","name","display_name") || "Unnamed user"}</p><p className="mt-1 text-[10px] text-slate-500">{value(row,"email") || "—"}</p></div>},{label:"Role",render:(row)=>formatLabel(value(row,"role.name","role_name","role"))},{label:"Facility access",render:(row)=>value(row,"facility_count","facilities_count") ?? (Array.isArray(row.facilities) ? row.facilities.length : "—")},{label:"Last login",keys:["last_login_at"]},{label:"Status",render:(row)=><StatusPill status={value(row,"status") ?? (value(row,"is_active") === true ? "active" : null)} />}]} /></Panel>
  </div>;
}
