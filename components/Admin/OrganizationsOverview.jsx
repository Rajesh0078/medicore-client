"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import DataTable from "@/components/Admin/DataTable";
import { Building02Icon, CheckmarkCircle02Icon, Clock01Icon, CancelCircleIcon } from "@hugeicons/core-free-icons";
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
  if (typeof organization.is_active === "boolean") {
    return organization.is_active ? "Active" : "Inactive";
  }
  return "Unknown";
};

const titleCase = (value) => {
  if (!value) return "—";
  return String(value).replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
};

const uniqueOptions = (rows, key, formatter = (value) => value) => {
  return [...new Set(rows.map((row) => row[key]).filter(Boolean))]
    .sort((a, b) => String(a).localeCompare(String(b)))
    .map((value) => ({ label: formatter(value), value: String(value).toLowerCase() }));
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-800 ring-emerald-700/20",
  Pending: "bg-amber-50 text-amber-800 ring-amber-700/20",
  Inactive: "bg-rose-50 text-rose-800 ring-rose-700/20",
  Unknown: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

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
      _category: read(organization, "organization_category") ?? "—",
      _entityType: read(organization, "legal_entity_type") ?? "—",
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
  }), [rows]);

  const columns = [
    {
      key: "organization",
      header: "Organization",
      render: (row) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            {row._name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            {row._code && row._code !== "—" && row._code.trim() ? (
              <Link href={`/admin/organizations/${encodeURIComponent(row._code.trim().toLowerCase())}`} className="max-w-56 truncate text-xs font-semibold text-slate-800 hover:text-primary-light hover:underline" aria-label={`Open ${row._name} workspace`}>{row._name}</Link>
            ) : (
              <span className="max-w-56 truncate text-xs font-semibold text-slate-800" title="Organization workspace is unavailable because no organization code is provided">{row._name}</span>
            )}
            <p className="mt-0.5 max-w-56 truncate text-[10px] text-slate-600">{row._legalName}</p>
            <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-500">{row._code}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Organization type",
      render: (row) => (
        <div className="max-w-40">
          <p className="text-xs font-medium text-slate-700">{titleCase(row._category)}</p>
          <p className="mt-0.5 text-[10px] text-slate-500">{titleCase(row._entityType)}</p>
        </div>
      ),
    },
    {
      key: "contact",
      header: "Primary contact",
      render: (row) => (
        <div className="max-w-52">
          <p className="truncate text-xs font-medium text-slate-800">{row._contactName}</p>
          <p className="mt-0.5 truncate text-[10px] text-slate-600">{row._email}</p>
          <p className="mt-0.5 text-[10px] text-slate-500">{row._phone}</p>
        </div>
      ),
    },
    {
      key: "location",
      header: "Location",
      render: (row) => (
        <div className="max-w-44">
          <p className="text-xs text-slate-700">{[row._city, row._state].filter((value) => value !== "—").join(", ") || "—"}</p>
          <p className="mt-0.5 text-[10px] text-slate-500">{[row._country, read(row, "pincode")].filter(Boolean).join(" · ")}</p>
        </div>
      ),
    },
    {
      key: "registration",
      header: "Registration",
      render: (row) => (
        <div className="max-w-40">
          <p className="text-xs font-medium text-slate-700">{row._registration}</p>
          <p className="mt-0.5 truncate text-[10px] text-slate-500">{row._registrationAuthority}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <span className={`inline-flex whitespace-nowrap rounded-[6px] px-2 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[row._status] ?? statusStyles.Unknown}`}>
          {row._status}
        </span>
      ),
    },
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
    { label: "Total organizations", value: stats.total, note: "Registered on MediCore", icon: Building02Icon, accent: "border-l-blue-500", iconTone: "bg-blue-100 text-blue-700" },
    { label: "Active organizations", value: stats.active, note: "Currently enabled", icon: CheckmarkCircle02Icon, accent: "border-l-emerald-500", iconTone: "bg-emerald-100 text-emerald-700" },
    { label: "Pending review", value: stats.pending, note: "Awaiting verification", icon: Clock01Icon, accent: "border-l-amber-500", iconTone: "bg-amber-100 text-amber-700" },
    { label: "Inactive organizations", value: stats.inactive, note: "Suspended or disabled", icon: CancelCircleIcon, accent: "border-l-rose-500", iconTone: "bg-rose-100 text-rose-700" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 pb-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <section key={card.label} className={`flex h-26 items-center justify-between rounded-[6px] border border-header-muted border-l-[3px] bg-white px-4 py-3 ${card.accent}`}>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700">{card.label}</p>
              <p className="mt-1.5 text-[25px] font-semibold leading-7 tracking-tight text-slate-900">{card.value.toLocaleString("en-IN")}</p>
              <p className="mt-1 text-[11px] text-slate-600">{card.note}</p>
            </div>
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] ${card.iconTone}`}><HugeiconsIcon icon={card.icon} size={24} strokeWidth={1.8} /></span>
          </section>
        ))}
      </div>

      {loadError && (
        <div role="alert" className="rounded-[6px] border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          Organization data could not be loaded: {loadError}. The table will show records when the API is available.
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm! font-semibold text-gray-700!">All organizations</h3>
          <p className="mt-0.5 text-xs text-slate-600">Review registered entities, ownership details, contacts, and platform status.</p>
        </div>
        <span className="shrink-0 rounded-[6px] border border-header-muted bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">{rows.length} records</span>
      </div>

      <DataTable
        rows={rows}
        columns={columns}
        rowKey="_id"
        itemLabel="organizations"
        searchKeys={["_name", "_legalName", "_code", "_email", "_phone", "_contactName", "_registration", "_city", "_state", "_country"]}
        searchPlaceholder="Search name, code, contact, registration or location..."
        filters={filters}
        emptyMessage={loadError ? "Unable to retrieve organizations from the server." : "No organizations have been registered yet."}
      />
    </div>
  );
}
