import React from "react";
import { FieldGrid, PageIntro, Panel, StatusPill, value, formatLabel } from "./shared";

export default function SettingsTab({ organization }) {
  const rows = [["Organization status",<StatusPill status={value(organization,"status") ?? (organization.is_active ? "active" : "inactive")} />],["Default country",value(organization,"country","country_of_incorporation")],["Timezone",value(organization,"timezone")],["Default currency",value(organization,"currency")],["Locale",value(organization,"locale")],["Date format",value(organization,"date_format")],["Organization category",formatLabel(value(organization,"organization_category"))],["Organization code",value(organization,"organization_code","code")]];
  return <div className="space-y-4">
    <PageIntro title="Organization settings" description="Review workspace-level configuration and operational defaults. These settings are shown as read-only until the organization settings API supports updates." />
    <Panel title="General configuration"><FieldGrid rows={rows}/></Panel>
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-2"><Panel title="Regional preferences"><p className="text-[11px] leading-5 text-slate-500">Regional preferences determine how dates, currency and localized content are presented across the organization's workspace.</p><FieldGrid rows={[["Timezone",value(organization,"timezone")],["Currency",value(organization,"currency")],["Country",value(organization,"country")],["Locale",value(organization,"locale")]]} columns="sm:grid-cols-2"/></Panel><Panel title="Workspace governance"><p className="text-[11px] leading-5 text-slate-500">Access policies, session rules and organization-wide defaults belong here when their configuration endpoints are available.</p><div className="mt-3 space-y-2">{["Authentication policy","Session management","Default facility access","Notification preferences"].map((item)=><div key={item} className="flex items-center justify-between border-b border-slate-100 py-2 text-[11px]"><span className="font-medium text-slate-700">{item}</span><span className="text-slate-400">Not configured</span></div>)}</div></Panel></div>
  </div>;
}
