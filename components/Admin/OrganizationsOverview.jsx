"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import DataTable from "@/components/Admin/DataTable";

const read = (item, ...keys) => {
  for (const key of keys) {
    const value = key.split(".").reduce((current, part) => current?.[part], item);
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return null;
};

const normalizeStatus = (value) => {
  const status = String(value ?? "unknown").toLowerCase().replaceAll("_", " ");
  if (["active", "approved", "enabled"].includes(status)) return "Active";
  if (["pending", "under review", "submitted"].includes(status)) return "Pending";
  if (["suspended", "inactive", "disabled", "rejected"].includes(status)) return "Inactive";
  return status.charAt(0).toUpperCase() + status.slice(1);
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
  Inactive: "bg-rose-50 text-rose-700 ring-rose-600/15",
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
};

export default function OrganizationsOverview({ organizations = [], loadError = null }) {
  const rows = useMemo(() => organizations.map((organization, index) => ({
    ...organization,
    _id: read(organization, "id", "organization_id", "tenant_id", "uuid") ?? index,
    _name: read(organization, "display_name", "name", "legal_name") ?? "Unnamed organization",
    _code: read(organization, "organization_code", "code", "slug") ?? "—",
    _email: read(organization, "email", "primary_email", "contact_email", "primary_contact.email") ?? "—",
    _location: [read(organization, "city", "address.city", "registered_address.city"), read(organization, "state", "address.state", "registered_address.state")].filter(Boolean).join(", ") || read(organization, "country", "address.country") || "—",
    _plan: read(organization, "subscription_plan.name", "plan.name", "plan_name", "subscription_plan_name") ?? "—",
    _facilities: read(organization, "facility_count", "facilities_count", "total_facilities") ?? (Array.isArray(organization.facilities) ? organization.facilities.length : "—"),
    _status: normalizeStatus(read(organization, "status", "organization_status", "approval_status")),
    _created: read(organization, "created_at", "created_on", "registered_at"),
  })), [organizations]);

  const stats = useMemo(() => ({
    total: rows.length,
    active: rows.filter((row) => row._status === "Active").length,
    pending: rows.filter((row) => row._status === "Pending").length,
    inactive: rows.filter((row) => row._status === "Inactive").length,
  }), [rows]);

  const columns = [
    {
      key: "organization",
      header: "Organization",
      render: (row) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-800">{row._name.slice(0, 1).toUpperCase()}</div>
          <div className="min-w-0">
            <p className="max-w-64 truncate font-semibold text-slate-800">{row._name}</p>
            <p className="mt-1 text-[11px] text-slate-400">{row._code}</p>
          </div>
        </div>
      ),
    },
    { key: "contact", header: "Contact", render: (row) => <span className="block max-w-48 truncate">{row._email}</span> },
    { key: "location", header: "Location", render: (row) => row._location },
    { key: "plan", header: "Subscription", render: (row) => <span className="font-medium text-slate-700">{row._plan}</span> },
    { key: "facilities", header: "Facilities", render: (row) => row._facilities },
    {
      key: "status",
      header: "Status",
      render: (row) => <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[row._status] ?? "bg-slate-100 text-slate-600 ring-slate-500/10"}`}>{row._status}</span>,
    },
    { key: "created", header: "Created", render: (row) => formatDate(row._created) },
  ];

  const filters = [{
    key: "_status",
    label: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Pending", value: "pending" },
      { label: "Inactive", value: "inactive" },
    ],
  }];

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Platform administration / Organizations</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">Organization overview</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">Manage healthcare organizations, review their platform status, and monitor subscription coverage.</p>
        </div>
        <Link href="/admin/organizations/create" className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-hover">
          <span className="mr-2 text-base leading-none">+</span> Create organization
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total organizations", value: stats.total, note: "Registered on MediCore", icon: "▦", tone: "bg-blue-50 text-blue-700" },
          { label: "Active organizations", value: stats.active, note: "Currently enabled", icon: "✓", tone: "bg-emerald-50 text-emerald-700" },
          { label: "Pending review", value: stats.pending, note: "Awaiting verification", icon: "◷", tone: "bg-amber-50 text-amber-700" },
          { label: "Inactive organizations", value: stats.inactive, note: "Suspended or disabled", icon: "−", tone: "bg-rose-50 text-rose-700" },
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">{card.value.toLocaleString("en-IN")}</p>
              </div>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-base font-semibold ${card.tone}`}>{card.icon}</span>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">{card.note}</p>
          </div>
        ))}
      </div>

      {loadError && (
        <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Organization data could not be loaded: {loadError}. The table will show records when the API is available.
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">All organizations</h3>
          <p className="mt-1 text-xs text-slate-500">A consolidated view of every organization registered on the platform.</p>
        </div>
        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-500"> {rows.length} records </span>
      </div>

      <DataTable
        rows={rows}
        columns={columns}
        rowKey="_id"
        searchKeys={["_name", "_code", "_email", "_location", "_plan"]}
        searchPlaceholder="Search organization, code, email or location..."
        filters={filters}
        emptyMessage={loadError ? "Unable to retrieve organizations from the server." : "No organizations have been registered yet."}
      />
    </div>
  );
}
