"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { value, EmptyState } from "./OrganizationWorkspace/shared";
import OverviewTab from "./OrganizationWorkspace/OverviewTab";
import DetailsTab from "./OrganizationWorkspace/DetailsTab";
import UsersTab from "./OrganizationWorkspace/UsersTab";
import FacilitiesTab from "./OrganizationWorkspace/FacilitiesTab";
import DepartmentsTab from "./OrganizationWorkspace/DepartmentsTab";
import SubscriptionTab from "./OrganizationWorkspace/SubscriptionTab";
import SettingsTab from "./OrganizationWorkspace/SettingsTab";
import ActivityTab from "./OrganizationWorkspace/ActivityTab";
import AuditLogsTab from "./OrganizationWorkspace/AuditLogsTab";
import DocumentsTab from "./OrganizationWorkspace/DocumentsTab";
import IntegrationsTab from "./OrganizationWorkspace/IntegrationsTab";

const tabs = [
  ["overview", "Overview"], ["details", "Details"], ["users", "Users"],
  ["facilities", "Facilities"], ["departments", "Departments"],
  ["subscription", "Subscription"], ["settings", "Settings"],
  ["activity", "Activity"], ["audit-logs", "Audit Logs"],
  ["documents", "Documents"], ["integrations", "Integrations"],
];

export default function OrganizationWorkspace({ organization }) {
  const search = useSearchParams();
  const requestedTab = search.get("tab") || "overview";
  const activeTab = tabs.some(([key]) => key === requestedTab) ? requestedTab : "overview";
  const code = value(organization, "organization_code", "code", "slug") || "—";

  const tabContent = {
    overview: <OverviewTab organization={organization} code={code} />,
    details: <DetailsTab organization={organization} />,
    users: <UsersTab organization={organization} />,
    facilities: <FacilitiesTab organization={organization} />,
    departments: <DepartmentsTab organization={organization} />,
    subscription: <SubscriptionTab organization={organization} />,
    settings: <SettingsTab organization={organization} />,
    activity: <ActivityTab organization={organization} />,
    "audit-logs": <AuditLogsTab organization={organization} />,
    documents: <DocumentsTab organization={organization} />,
    integrations: <IntegrationsTab organization={organization} />,
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-4">
        <nav aria-label="Organization sections" className="flex gap-1 overflow-x-auto rounded-[6px] border border-header-muted bg-white p-1">
          {tabs.map(([key, title]) => (
            <Link
              key={key}
              href={key === "overview" ? `/admin/organizations/${encodeURIComponent(code)}` : `/admin/organizations/${encodeURIComponent(code)}?tab=${key}`}
              aria-current={activeTab === key ? "page" : undefined}
              className={`shrink-0 rounded-[6px] px-3 py-2 text-[11px] font-semibold transition-colors ${activeTab === key ? "bg-primary-light text-white" : "text-slate-700 hover:bg-slate-100"}`}
            >
              {title}
            </Link>
          ))}
        </nav>
        {tabContent[activeTab] || <EmptyState title="Section not found" detail="Choose a section from the organization navigation." />}
      </main>
    </div>
  );
}
