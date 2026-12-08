"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import DataTable from "@/components/Admin/DataTable";
import {
  Building02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CancelCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const read = (item, ...keys) => {
  for (const key of keys) {
    const value = key.split(".").reduce((current, part) => current?.[part], item);
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return null;
};

const normalizeStatus = (organization) => {
  const rawStatus = read(organization, "status", "organization_status", "approval_status");
  if (rawStatus !== null) {
    const status = String(rawStatus).toLowerCase().replaceAll("_", " ");
    if (["active", "approved", "enabled"].includes(status)) return "Active";
    if (["pending", "under review", "submitted"].includes(status)) return "Pending";
    if (["suspended", "inactive", "disabled", "rejected"].includes(status)) return "Inactive";
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
  if (typeof organization.is_active === "boolean") return organization.is_active ? "Active" : "Inactive";
  return "Unknown";
};

const titleCase = (value) => {
  if (!value) return "Not specified";
  return String(value).replaceAll("_", " ").replace(/\\b\\w/g, (letter) => letter.toUpperCase());
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
};

const uniqueOptions = (rows, key, formatter = (value) => value) =>
  [...new Set(rows.map((row) => row[key]).filter(Boolean))]
    .sort((a, b) => String(a).localeCompare(String(b)))
    .map((value) => ({ label: formatter(value), value: String(value).toLowerCase() }));

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-800 ring-emerald-700/20",
  Pending: "bg-amber-50 text-amber-800 ring-amber-700/20",
  Inactive: "bg-rose-50 text-rose-800 ring-rose-700/20",
  Unknown: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

const compactNumber = (value) => Number(value || 0).toLocaleString("en-IN");

function InsightPanel({ title, description, children, action }) {
  return (
    <section className="min-w-0 rounded-[6px] border border-header-muted bg-white">
      <div className="flex items-start justify-between gap-3 border-b border-header-muted px-4 py-3">
        <div>
          <h3 className="text-xs font-semibold text-slate-800">{title}</h3>
          <p className="mt-1 text-[10px] text-slate-500">{description}</p>
        </div>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export default function OrganizationsOverview({ organizations = [], loadError = null }) {
  const rows = useMemo(() => organizations.map((organization, index) => {
    const city = read(organization, "city", "address.city", "registered_address.city");
    const state = read(organization, "state", "address.state", "registered_address.state");
    const country = read(organization, "country", "address.country") ?? "—";
    return {
      ...organization,
      _id: read(organization, "id", "organization_id", "tenant_id", "uuid") ?? index,
      _name: read(organization, "display_name", "name", "legal_name") ?? "Unnamed organization",
      _legalName: read(organization, "legal_name") ?? "—",
      _code: read(organization, "organization_code", "code", "slug") ?? "—",
      _category: read(organization, "organization_category") ?? "Not specified",
      _entityType: read(organization, "legal_entity_type") ?? "Not specified",
      _contactName: read(organization, "primary_contact_person") ?? "—",
      _designation: read(organization, "contact_designation") ?? "—",
      _email: read(organization, "email", "primary_email", "contact_email", "primary_contact.email") ?? "—",
      _phone: read(organization, "phone", "primary_phone", "primary_contact.phone") ?? "—",
      _city: city ?? "—",
      _state: state ?? "—",
      _country: country,
      _location: [city, state, country].filter(Boolean).join(", "),
      _registration: read(organization, "registration_number") ?? "—",
      _registrationAuthority: read(organization, "registration_authority") ?? "—",
      _status: normalizeStatus(organization),
      _created: read(organization, "created_at", "created_on", "registered_at"),
    };
  }), [organizations]);

  const stats = useMemo(() => ({
    total: rows.length,
    active: rows.filter((row) => row._status === "Active").length,
    pending: rows.filter((row) => row._status === "Pending").length,
    inactive: rows.filter((row) => row._status === "Inactive").length,
    unknown: rows.filter((row) => row._status === "Unknown").length,
  }), [rows]);

  const categoryBreakdown = useMemo(() => {
    const counts = rows.reduce((acc, row) => {
      const key = titleCase(row._category);
      acc.set(key, (acc.get(key) || 0) + 1);
      return acc;
    }, new Map());
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [rows]);

  const locationBreakdown = useMemo(() => {
    const counts = rows.reduce((acc, row) => {
      const key = row._state !== "—" ? row._state : row._country;
      if (key && key !== "—") acc.set(key, (acc.get(key) || 0) + 1);
      return acc;
    }, new Map());
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [rows]);

  const recentOrganizations = useMemo(() => [...rows]
    .filter((row) => row._created && !Number.isNaN(new Date(row._created).getTime()))
    .sort((a, b) => new Date(b._created) - new Date(a._created))
    .slice(0, 4), [rows]);

  const columns = [
    {
      key: "organization",
      header: "Organization",
      render: (row) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            {row._name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            {row._code && row._code !== "—" && row._code.trim() ? (
              <Link href={`/admin/organizations/${encodeURIComponent(row._code.trim().toLowerCase())}`} className="max-w-56 truncate text-xs font-semibold text-slate-800 hover:text-primary-light hover:underline" aria-label={`Open ${row._name} workspace`}>{row._name}</Link>
            ) : <span className="max-w-56 truncate text-xs font-semibold text-slate-800">{row._name}</span>}
            <p className="mt-0.5 max-w-56 truncate text-[10px] text-slate-600">{row._legalName}</p>
            <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-500">{row._code}</p>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Organization type", render: (row) => <div className="max-w-40"><p className="text-xs font-medium text-slate-700">{titleCase(row._category)}</p><p className="mt-0.5 text-[10px] text-slate-500">{titleCase(row._entityType)}</p></div> },
    { key: "contact", header: "Primary contact", render: (row) => <div className="max-w-52"><p className="truncate text-xs font-medium text-slate-800">{row._contactName}</p><p className="mt-0.5 truncate text-[10px] text-slate-600">{row._email}</p><p className="mt-0.5 text-[10px] text-slate-500">{row._phone}</p></div> },
    { key: "location", header: "Location", render: (row) => <div className="max-w-44"><p className="text-xs text-slate-700">{[row._city, row._state].filter((value) => value !== "—").join(", ") || "—"}</p><p className="mt-0.5 text-[10px] text-slate-500">{[row._country, read(row, "pincode")].filter(Boolean).join(" · ")}</p></div> },
    { key: "registration", header: "Registration", render: (row) => <div className="max-w-40"><p className="text-xs font-medium text-slate-700">{row._registration}</p><p className="mt-0.5 truncate text-[10px] text-slate-500">{row._registrationAuthority}</p></div> },
    { key: "status", header: "Status", render: (row) => <span className={`inline-flex whitespace-nowrap rounded-[6px] px-2 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[row._status] ?? statusStyles.Unknown}`}>{row._status}</span> },
    { key: "created", header: "Created", render: (row) => <span className="whitespace-nowrap text-xs text-slate-700">{formatDate(row._created)}</span> },
  ];

  const filters = [
    { key: "_status", label: "Status", options: uniqueOptions(rows, "_status") },
    { key: "_category", label: "Category", options: uniqueOptions(rows, "_category", titleCase) },
    { key: "_entityType", label: "Entity type", options: uniqueOptions(rows, "_entityType", titleCase) },
    { key: "_state", label: "State", options: uniqueOptions(rows, "_state") },
    { key: "_country", label: "Country", options: uniqueOptions(rows, "_country") },
  ];

  const summaryCards = [
    { label: "Total organizations", value: stats.total, note: "Organizations registered", icon: Building02Icon, tone: "text-blue-700 bg-blue-50", border: "border-t-blue-600" },
    { label: "Active organizations", value: stats.active, note: "Currently enabled", icon: CheckmarkCircle02Icon, tone: "text-emerald-700 bg-emerald-50", border: "border-t-emerald-600" },
    { label: "Pending review", value: stats.pending, note: "Awaiting verification", icon: Clock01Icon, tone: "text-amber-700 bg-amber-50", border: "border-t-amber-500" },
    { label: "Inactive organizations", value: stats.inactive, note: "Suspended or disabled", icon: CancelCircleIcon, tone: "text-rose-700 bg-rose-50", border: "border-t-rose-600" },
  ];

  const renderBreakdown = (items) => items.length ? (
    <div className="space-y-3">
      {items.map(([label, count]) => (
        <div key={label}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-[11px]">
            <span className="truncate font-medium text-slate-700">{label}</span>
            <span className="shrink-0 tabular-nums text-slate-500">{count} <span className="text-slate-400">· {stats.total ? Math.round((count / stats.total) * 100) : 0}%</span></span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#2256da]" style={{ width: `${stats.total ? (count / stats.total) * 100 : 0}%` }} /></div>
        </div>
      ))}
    </div>
  ) : <p className="text-[11px] text-slate-500">No category or location data available yet.</p>;

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 pb-8">
      <section className="flex flex-col justify-between gap-3 rounded-[6px] border border-header-muted bg-white px-4 py-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">Platform directory</p></div>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-slate-900">Organization portfolio</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-600">Monitor registered healthcare organizations, review onboarding status, and manage each organization workspace from one place.</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="rounded-[6px] border border-header-muted bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">Directory · {compactNumber(rows.length)} records</span>
          <Link href="/admin/organizations/create" className="inline-flex min-h-9 items-center justify-center rounded-[6px] bg-primary-light px-3.5 text-xs font-semibold text-white transition-colors hover:opacity-90">+ Add organization</Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <section key={card.label} className={`flex min-h-[112px] items-center justify-between gap-3 rounded-[6px] border border-header-muted border-t-[3px] bg-white px-4 py-3 ${card.border}`}>
            <div className="min-w-0"><p className="text-xs font-semibold text-slate-700">{card.label}</p><p className="mt-1.5 text-[26px] font-semibold leading-7 tracking-tight text-slate-900 tabular-nums">{compactNumber(card.value)}</p><p className="mt-1 text-[11px] text-slate-500">{card.note}</p></div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] ${card.tone}`}><HugeiconsIcon icon={card.icon} size={21} strokeWidth={1.8} /></span>
          </section>
        ))}
      </div>

      {loadError && <div role="alert" className="rounded-[6px] border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">Organization data could not be loaded: {loadError}. Displayed metrics are unavailable until the API responds successfully.</div>}

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
        <InsightPanel title="Organization status" description="Current status mix across the loaded directory">
          <div className="mb-3 flex h-2 overflow-hidden rounded-full bg-slate-100">
            {stats.total > 0 && <><div className="bg-emerald-500" style={{ width: `${(stats.active / stats.total) * 100}%` }} /><div className="bg-amber-400" style={{ width: `${(stats.pending / stats.total) * 100}%` }} /><div className="bg-rose-500" style={{ width: `${(stats.inactive / stats.total) * 100}%` }} /><div className="bg-slate-300" style={{ width: `${(stats.unknown / stats.total) * 100}%` }} /></>}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {[["Active", stats.active, "bg-emerald-500"], ["Pending", stats.pending, "bg-amber-400"], ["Inactive", stats.inactive, "bg-rose-500"], ["Unknown", stats.unknown, "bg-slate-300"]].map(([label, value, color]) => <div key={label} className="flex items-center gap-2"><span className={`h-2 w-2 shrink-0 rounded-full ${color}`} /><span className="text-[11px] text-slate-600">{label}</span><strong className="ml-auto text-xs font-semibold tabular-nums text-slate-800">{value}</strong></div>)}
          </div>
          <p className="mt-3 border-t border-slate-100 pt-2.5 text-[10px] leading-4 text-slate-500">Status totals are calculated from the organizations returned by the current API response.</p>
        </InsightPanel>
        <InsightPanel title="Organization categories" description="Portfolio distribution by registered category">{renderBreakdown(categoryBreakdown)}</InsightPanel>
        <InsightPanel title="Geographic footprint" description="Top locations by state, falling back to country">{renderBreakdown(locationBreakdown)}</InsightPanel>
      </div>

      <InsightPanel title="Recently registered" description="Latest organizations based on their recorded creation date" action={<span className="text-[10px] font-medium text-slate-500">Latest 4</span>}>
        {recentOrganizations.length ? <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {recentOrganizations.map((row) => <div key={row._id} className="min-w-0 rounded-[6px] border border-slate-100 bg-slate-50/70 p-3">
            <div className="flex items-center gap-2"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-slate-200 bg-white text-[11px] font-semibold text-slate-700">{row._name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-[11px] font-semibold text-slate-800">{row._name}</p><p className="truncate text-[10px] text-slate-500">{row._code}</p></div></div>
            <div className="mt-3 flex items-center justify-between gap-2"><span className={`rounded-[5px] px-2 py-1 text-[9px] font-semibold ${statusStyles[row._status] ?? statusStyles.Unknown}`}>{row._status}</span><span className="text-[10px] text-slate-500">{formatDate(row._created)}</span></div>
            {row._code !== "—" && <Link href={`/admin/organizations/${encodeURIComponent(row._code.trim().toLowerCase())}`} className="mt-2 inline-flex text-[10px] font-semibold text-primary-light hover:underline">Open workspace →</Link>}
          </div>)}
        </div> : <p className="text-[11px] text-slate-500">Creation dates are not available for the organizations currently returned.</p>}
      </InsightPanel>

      <section className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div><h3 className="text-sm font-semibold text-slate-800">Organization directory</h3><p className="mt-1 text-xs text-slate-600">Search, filter, and open organization records to review their full workspace.</p></div>
        <span className="shrink-0 text-[11px] font-medium text-slate-500">{compactNumber(rows.length)} records in this view</span>
      </section>

      <DataTable rows={rows} columns={columns} rowKey="_id" itemLabel="organizations" searchKeys={["_name", "_legalName", "_code", "_email", "_phone", "_contactName", "_registration", "_city", "_state", "_country"]} searchPlaceholder="Search name, code, contact, registration or location..." filters={filters} emptyMessage={loadError ? "Unable to retrieve organizations from the server." : "No organizations have been registered yet."} />
      <p className="text-[10px] leading-4 text-slate-500">Portfolio insights reflect the records loaded from the organizations API. They are not historical trends or tenant-wide analytics unless the API returns the complete organization directory.</p>
    </div>
  );
}
