import React from "react";
import { DataTable, EmptyState, MetricCard, PageIntro, Panel, StatusPill, value, formatLabel } from "./shared";

export default function FacilitiesTab({ organization }) {
  const rows = value(organization, "facilities", "facility_list");
  const list = Array.isArray(rows) ? rows : [];
  const active = list.filter((item) => String(value(item, "status") || "").toLowerCase() === "active").length;
  const types = new Set(list.map((item) => value(item, "facility_type", "type")).filter(Boolean)).size;
  return <div className="space-y-4">
    <PageIntro title="Facilities" description="Manage the healthcare locations operated by this organization, including hospitals, clinics, laboratories, diagnostic centres and pharmacies." />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><MetricCard label="Total facilities" count={value(organization, "facility_count", "facilities_count") ?? (Array.isArray(rows) ? list.length : null)} note="Organization facilities" /><MetricCard label="Active facilities" count={Array.isArray(rows) ? active : null} note="Based on loaded facility records" tone="emerald" /><MetricCard label="Facility types" count={Array.isArray(rows) ? types : null} note="Distinct types in loaded records" tone="indigo" /></div>
    <Panel title="Facility directory"><DataTable rows={list} emptyTitle="No facility records available" emptyDetail="The current organization response does not include facilities. Connect the organization facilities endpoint to populate this directory." columns={[{label:"Facility",keys:["name","display_name"]},{label:"Facility code",keys:["facility_code","code"]},{label:"Type",render:(row)=>formatLabel(value(row,"facility_type","type"))},{label:"City",keys:["city"]},{label:"Departments",keys:["department_count","departments_count"]},{label:"Status",render:(row)=><StatusPill status={value(row,"status")} />}]}/></Panel>
  </div>;
}
