"use client";

import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search, Refresh, ArrowDown01Icon } from "@hugeicons/core-free-icons";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
};

const normalize = (value) => String(value ?? "").toLowerCase();

const statusClass = (status) => {
  const value = normalize(status);
  if (value === "success") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (value === "failed" || value === "failure" || value === "error") return "border-rose-200 bg-rose-50 text-rose-700";
  if (value === "pending") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-slate-200 bg-slate-50 text-slate-600";
};

const severityClass = (severity) => {
  const value = normalize(severity);
  if (value === "critical" || value === "high") return "text-rose-700";
  if (value === "warning" || value === "medium") return "text-amber-700";
  return "text-slate-600";
};

const StatCard = ({ label, value, note }) => (
  <div className="min-w-0 rounded-[6px] border border-header-muted bg-white px-3.5 py-3">
    <p className="text-[11px] font-medium text-slate-500">{label}</p>
    <p className="mt-1 text-[22px] font-semibold leading-7 tabular-nums text-slate-900">{value}</p>
    <p className="mt-0.5 text-[10px] text-slate-500">{note}</p>
  </div>
);

const AuditLogsOverview = ({ logs = [], pagination = null, error = "" }) => {
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const pageSize = 10;

  const modules = useMemo(
    () => [...new Set(logs.map((log) => log.module).filter(Boolean))].sort(),
    [logs],
  );

  const filteredLogs = useMemo(() => {
    const term = query.trim().toLowerCase();
    return logs.filter((log) => {
      const searchable = [
        log.actor_type,
        log.actor_role,
        log.module,
        log.action,
        log.resource_type,
        log.resource_id,
        log.ip_address,
        log.event_id,
      ].map(normalize).join(" ");
      return (
        (!term || searchable.includes(term)) &&
        (moduleFilter === "all" || normalize(log.module) === normalize(moduleFilter)) &&
        (severityFilter === "all" || normalize(log.severity) === normalize(severityFilter)) &&
        (statusFilter === "all" || normalize(log.status) === normalize(statusFilter))
      );
    });
  }, [logs, query, moduleFilter, severityFilter, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const visibleLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);
  const successCount = logs.filter((log) => normalize(log.status) === "success").length;
  const failedCount = logs.filter((log) => ["failed", "failure", "error"].includes(normalize(log.status))).length;
  const warningCount = logs.filter((log) => ["warning", "critical", "high"].includes(normalize(log.severity))).length;

  const resetFilters = () => {
    setQuery("");
    setModuleFilter("all");
    setSeverityFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
        <StatCard label="Total events" value={pagination?.total ?? logs.length} note="Recorded platform events" />
        <StatCard label="Successful" value={successCount} note="Events completed successfully" />
        <StatCard label="Failed" value={failedCount} note="Events with failure status" />
        <StatCard label="Warnings" value={warningCount} note="Warning or critical severity" />
      </div>

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="flex flex-col gap-3 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[13px] font-semibold text-slate-900">Audit trail</h2>
            <p className="mt-0.5 text-[11px] text-slate-500">Review platform actions, access events, and resource changes</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative min-w-0 sm:w-[230px]">
              <HugeiconsIcon icon={Search} size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => { setQuery(event.target.value); setPage(1); }}
                placeholder="Search audit events..."
                aria-label="Search audit events"
                className="!m-0 h-8! w-full! rounded-[6px]! border-header-muted! !pl-8 !text-xs text-slate-800 placeholder:!text-slate-400 focus:!border-primary-light"
              />
            </div>
            <select aria-label="Filter by module" value={moduleFilter} onChange={(event) => { setModuleFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All modules</option>
              {modules.map((module) => <option key={module} value={module}>{module}</option>)}
            </select>
            <select aria-label="Filter by severity" value={severityFilter} onChange={(event) => { setSeverityFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All severity</option>
              {["INFO", "WARNING", "HIGH", "CRITICAL"].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <select aria-label="Filter by status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All statuses</option>
              {["SUCCESS", "FAILED", "PENDING"].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <button type="button" onClick={resetFilters} className="flex h-8 items-center justify-center gap-1.5 rounded-[6px] border border-header-muted px-2.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50">
              <HugeiconsIcon icon={Refresh} size={14} /> Reset
            </button>
          </div>
        </div>

        {error ? (
          <div className="px-5 py-12 text-center">
            <p className="text-[13px] font-semibold text-slate-800">Audit logs could not be loaded</p>
            <p className="mt-1 text-[11px] text-slate-500">{error}</p>
          </div>
        ) : (
          <>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left">
                <thead className="bg-slate-50">
                  <tr>
                    {["Event", "Actor", "Module / Action", "Resource", "Severity", "Status", "Date & time", ""].map((heading) => (
                      <th key={heading || "details"} scope="col" className="whitespace-nowrap border-b border-header-muted px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.06em] text-slate-700">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleLogs.map((log) => {
                    const isExpanded = expandedId === log.id;
                    return (
                      <React.Fragment key={log.id ?? log.event_id}>
                        <tr className="h-[54px] transition-colors hover:bg-slate-50/70">
                          <td className="px-3 py-2">
                            <p className="font-mono text-[10px] text-slate-700">#{log.id ?? "—"}</p>
                            <p className="mt-0.5 max-w-[125px] truncate text-[9px] text-slate-400" title={log.event_id}>{log.event_id || "Event ID unavailable"}</p>
                          </td>
                          <td className="px-3 py-2">
                            <p className="text-[11px] font-semibold text-slate-800">{log.actor_type || "System"}</p>
                            <p className="mt-0.5 text-[10px] text-slate-500">{log.actor_role || "—"}</p>
                          </td>
                          <td className="px-3 py-2">
                            <p className="text-[11px] font-semibold text-slate-800">{log.module || "—"}</p>
                            <p className="mt-0.5 text-[10px] text-slate-500">{log.action || "—"}</p>
                          </td>
                          <td className="px-3 py-2">
                            <p className="text-[11px] font-medium text-slate-700">{log.resource_type || "—"}</p>
                            <p className="mt-0.5 text-[10px] text-slate-500">{log.resource_id || "No resource ID"}</p>
                          </td>
                          <td className="px-3 py-2"><span className={`text-[10px] font-semibold ${severityClass(log.severity)}`}>{log.severity || "INFO"}</span></td>
                          <td className="px-3 py-2"><span className={`inline-flex rounded-full border px-2 py-1 text-[9px] font-semibold ${statusClass(log.status)}`}>{log.status || "UNKNOWN"}</span></td>
                          <td className="whitespace-nowrap px-3 py-2 text-[10px] text-slate-600">{formatDate(log.created_at)}</td>
                          <td className="px-3 py-2">
                            <button type="button" onClick={() => setExpandedId(isExpanded ? null : log.id)} aria-label={isExpanded ? "Hide event details" : "Show event details"} aria-expanded={isExpanded} className="flex h-7 w-7 items-center justify-center rounded-[6px] text-slate-500 hover:bg-slate-100">
                              <HugeiconsIcon icon={ArrowDown01Icon} size={15} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                            </button>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-slate-50/70">
                            <td colSpan={8} className="px-4 py-3">
                              <div className="grid gap-3 md:grid-cols-3">
                                <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Request details</p><p className="text-[11px] text-slate-700">IP: {log.ip_address || "—"}</p><p className="mt-1 break-all text-[10px] text-slate-500">Request ID: {log.request_id || "—"}</p></div>
                                <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Previous values</p><pre className="max-h-32 overflow-auto whitespace-pre-wrap break-words rounded-[6px] border border-slate-200 bg-white p-2 text-[10px] text-slate-600">{JSON.stringify(log.old_values ?? {}, null, 2)}</pre></div>
                                <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">New values / metadata</p><pre className="max-h-32 overflow-auto whitespace-pre-wrap break-words rounded-[6px] border border-slate-200 bg-white p-2 text-[10px] text-slate-600">{JSON.stringify({ new_values: log.new_values ?? {}, event_metadata: log.event_metadata ?? {} }, null, 2)}</pre></div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                  {visibleLogs.length === 0 && <tr><td colSpan={8} className="px-5 py-12 text-center text-xs text-slate-500">{logs.length ? "No audit events match the selected filters." : "No audit events have been recorded yet."}</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-slate-600">Showing <span className="font-semibold text-slate-800">{filteredLogs.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredLogs.length)}</span> of <span className="font-semibold text-slate-800">{filteredLogs.length}</span> events <span className="text-slate-400">({pagination?.total ?? logs.length} fetched)</span></p>
              <div className="flex items-center justify-between gap-1 sm:justify-start">
                <button type="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40">Previous</button>
                <span className="px-2 text-[11px] font-semibold text-slate-700">{page} / {pageCount}</span>
                <button type="button" disabled={page >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40">Next</button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default AuditLogsOverview;
