import React from "react";
import { DataTable, MetricCard, PageIntro, Panel, StatusPill, value, formatLabel } from "./shared";

export default function DepartmentsTab({ organization }) {
  const source = value(organization, "departments");
  const rows = Array.isArray(source) ? source : [];
  const facilities = new Set(rows.map((item)=>value(item,"facility.name","facility_name")).filter(Boolean)).size;
  return <div className="space-y-4">
    <PageIntro title="Departments" description="View the operational departments configured across the organization's facilities. Departments provide the structure for staff assignment, inventory ownership and work-order routing." />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><MetricCard label="Total departments" count={value(organization,"department_count","departments_count") ?? (Array.isArray(source) ? rows.length : null)} note="Organization departments" /><MetricCard label="Facilities represented" count={Array.isArray(source) ? facilities : null} note="From loaded department records" tone="indigo" /><MetricCard label="Active departments" count={Array.isArray(source) ? rows.filter((item)=>String(value(item,"status")||"").toLowerCase()==="active").length : null} note="Based on loaded records" tone="emerald" /></div>
    <Panel title="Department directory"><DataTable rows={rows} emptyTitle="No department records available" emptyDetail="Department data is not present in the current organization response. Connect the organization departments endpoint to populate this directory." columns={[{label:"Department",keys:["name","display_name"]},{label:"Department code",keys:["department_code","code"]},{label:"Facility",keys:["facility.name","facility_name"]},{label:"Head / owner",keys:["head.full_name","head_name","manager_name"]},{label:"Staff",keys:["staff_count","employee_count"]},{label:"Status",render:(row)=><StatusPill status={value(row,"status")} />}]}/></Panel>
  </div>;
}
