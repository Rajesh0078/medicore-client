"use client";

import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search, Refresh, ArrowDown01Icon } from "@hugeicons/core-free-icons";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(date);
};
const normalize = (value) => String(value ?? "").toLowerCase();
const statusClass = (status) => {
  const value = normalize(status);
  if (value === "success") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (["failed", "failure", "error"].includes(value)) return "border-rose-200 bg-rose-50 text-rose-700";
  if (value === "pending") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-slate-200 bg-slate-50 text-slate-600";
};
const severityClass = (severity) => {
  const value = normalize(severity);
  if (["critical", "high"].includes(value)) return "text-rose-700";
  if (["warning", "medium"].includes(value)) return "text-amber-700";
  return "text-slate-600";
};
const StatCard = ({ label, value, note, tone = "blue", active = false, onClick, icon }) => {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    red: "bg-rose-50 text-rose-700",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`group min-w-0 rounded-[7px] border bg-white p-3.5 text-left transition hover:border-primary-light hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light ${active ? "border-primary-light ring-1 ring-primary-light/30" : "border-header-muted"}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold text-slate-600">{label}</p>
        <span className={`flex h-8 w-8 items-center justify-center rounded-[6px] text-[10px] font-bold ${tones[tone]}`}>{icon}</span>
      </div>
      <p className="mt-2 text-[25px] font-semibold leading-7 tabular-nums tracking-tight text-slate-900">{value}</p>
      <p className="mt-1.5 text-[10px] text-slate-500">{note}</p>
      <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400 group-hover:text-primary">Click to filter</p>
    </button>
  );
};

const AuditLogsOverview = ({ logs = [], pagination = null, error = "" }) => {
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const pageSize = 10;

  const modules = useMemo(() => [...new Set(logs.map((log) => log.module).filter(Boolean))].sort(), [logs]);
  const filteredLogs = useMemo(() => {
    const term = query.trim().toLowerCase();
    return logs.filter((log) => {
      const searchable = [log.actor_type, log.actor_role, log.module, log.action, log.resource_type, log.resource_id, log.ip_address, log.event_id, log.request_id].map(normalize).join(" ");
      return (!term || searchable.includes(term)) &&
        (moduleFilter === "all" || normalize(log.module) === normalize(moduleFilter)) &&
        (severityFilter === "all" || (severityFilter === "elevated" ? ["warning", "medium", "high", "critical"].includes(normalize(log.severity)) : normalize(log.severity) === normalize(severityFilter))) &&
        (statusFilter === "all" || normalize(log.status) === normalize(statusFilter));
    });
  }, [logs, query, moduleFilter, severityFilter, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const visibleLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);
  const successCount = logs.filter((log) => normalize(log.status) === "success").length;
  const failedCount = logs.filter((log) => ["failed", "failure", "error"].includes(normalize(log.status))).length;
  const warningCount = logs.filter((log) => ["warning", "medium", "critical", "high"].includes(normalize(log.severity))).length;
  const successRate = logs.length ? Math.round((successCount / logs.length) * 100) : 0;
  const actorCount = new Set(logs.map((log) => log.actor_role || log.actor_type).filter(Boolean)).size;
  const latestEvent = logs.reduce((latest, log) => {
    const date = new Date(log.created_at);
    return !Number.isNaN(date.getTime()) && (!latest || date > latest) ? date : latest;
  }, null);

  const moduleBreakdown = useMemo(() => {
    const counts = logs.reduce((result, log) => {
      const key = log.module || "Unspecified";
      result[key] = (result[key] || 0) + 1;
      return result;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [logs]);
  const actorBreakdown = useMemo(() => {
    const counts = logs.reduce((result, log) => {
      const key = log.actor_type || "Unknown";
      result[key] = (result[key] || 0) + 1;
      return result;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [logs]);
  const severityBreakdown = useMemo(() => {
    const counts = logs.reduce((result, log) => {
      const key = (log.severity || "INFO").toUpperCase();
      result[key] = (result[key] || 0) + 1;
      return result;
    }, {});
    return ["INFO", "WARNING", "MEDIUM", "HIGH", "CRITICAL"].map((key) => [key, counts[key] || 0]).filter(([, count]) => count > 0);
  }, [logs]);
  const distributionMax = Math.max(1, ...moduleBreakdown.map(([, count]) => count), ...actorBreakdown.map(([, count]) => count));

  const resetFilters = () => {
    setQuery(""); setModuleFilter("all"); setSeverityFilter("all"); setStatusFilter("all"); setPage(1);
  };
  const setQuickStatus = (value) => {
    setStatusFilter(value);
    setSeverityFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <section className="rounded-[7px] border border-header-muted bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#edf2ff] text-[11px] font-bold text-primary">AT</span>
              <div>
                <h2 className="text-[14px] font-semibold text-slate-900">Platform audit overview</h2>
                <p className="text-[11px] text-slate-500">A consolidated view of recorded administrative and system activity</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px]">
            <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600">Latest event <strong className="ml-1 font-semibold text-slate-800">{latestEvent ? formatDate(latestEvent) : "—"}</strong></span>
            <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600">Actor categories <strong className="ml-1 font-semibold text-slate-800">{actorCount}</strong></span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
          <StatCard label="Total events" value={pagination?.total ?? logs.length} note={`${logs.length} records loaded for analysis`} tone="blue" icon="EV" onClick={resetFilters} />
          <StatCard label="Successful events" value={successCount} note={`${successRate}% of loaded records`} tone="green" icon="OK" active={statusFilter === "SUCCESS"} onClick={() => setQuickStatus("SUCCESS")} />
          <StatCard label="Failed events" value={failedCount} note="Requires review where unexpected" tone="red" icon="!" active={statusFilter === "FAILED"} onClick={() => setQuickStatus("FAILED")} />
          <StatCard label="Elevated severity" value={warningCount} note="Warning, high or critical severity" tone="amber" icon="!" active={severityFilter === "WARNING"} onClick={() => { setSeverityFilter("elevated"); setStatusFilter("all"); setPage(1); }} />
        </div>
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[10px]">
              <span className="font-medium text-slate-600">Successful event ratio</span>
              <strong className="tabular-nums text-slate-800">{successRate}%</strong>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${successRate}%` }} /></div>
          </div>
          <p className="self-end text-[10px] text-slate-400">Summary metrics are calculated from the records currently fetched by this page.</p>
        </div>
      </section>

      <section className="grid gap-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.9fr)]">
        <div className="rounded-[7px] border border-header-muted bg-white p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-[13px] font-semibold text-slate-900">Activity distribution</h2>
              <p className="mt-0.5 text-[11px] text-slate-500">Where recorded activity is occurring across the platform</p>
            </div>
            <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-500">Loaded records</span>
          </div>
          {moduleBreakdown.length ? <div className="mt-4 space-y-3">
            {moduleBreakdown.map(([module, count]) => <div key={module}>
              <div className="mb-1 flex items-center justify-between gap-3 text-[10px]">
                <span className="truncate font-medium text-slate-700">{module}</span>
                <span className="shrink-0 tabular-nums text-slate-500">{count} <span className="text-slate-400">events</span></span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#4169c8]" style={{ width: `${(count / distributionMax) * 100}%` }} /></div>
            </div>)}
          </div> : <p className="mt-4 rounded-[6px] bg-slate-50 px-3 py-5 text-center text-[11px] text-slate-500">Module activity will appear when audit events are available.</p>}
          <p className="mt-3 border-t border-slate-100 pt-2.5 text-[10px] leading-4 text-slate-400">This view summarizes the records loaded on this page, not the complete historical dataset.</p>
        </div>

        <div className="space-y-3">
          <div className="rounded-[7px] border border-header-muted bg-white p-4">
            <h2 className="text-[13px] font-semibold text-slate-900">Who is generating activity?</h2>
            <p className="mt-0.5 text-[11px] text-slate-500">Breakdown by recorded actor type</p>
            {actorBreakdown.length ? <div className="mt-3 space-y-2.5">
              {actorBreakdown.map(([actor, count]) => <div key={actor} className="flex items-center justify-between gap-3 text-[10px]">
                <span className="truncate font-medium text-slate-700">{actor}</span>
                <span className="tabular-nums text-slate-600">{count} <span className="text-slate-400">events</span></span>
              </div>)}
            </div> : <p className="mt-3 text-[11px] text-slate-500">Actor information is not available yet.</p>}
          </div>

          <div className="rounded-[7px] border border-header-muted bg-white p-4">
            <h2 className="text-[13px] font-semibold text-slate-900">Severity classification</h2>
            <p className="mt-0.5 text-[11px] text-slate-500">How events are categorized for review</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {severityBreakdown.length ? severityBreakdown.map(([severity, count]) => <span key={severity} className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-1 text-[9px] font-semibold ${severityClass(severity)} ${["HIGH", "CRITICAL"].includes(severity) ? "border-rose-100 bg-rose-50" : ["WARNING", "MEDIUM"].includes(severity) ? "border-amber-100 bg-amber-50" : "border-slate-200 bg-slate-50"}`}>{severity}<span className="tabular-nums opacity-75">{count}</span></span>) : <span className="text-[11px] text-slate-500">No severity classifications available.</span>}
            </div>
            <p className="mt-3 text-[10px] leading-4 text-slate-400">Severity indicates the review priority assigned to an event; it does not by itself confirm a security incident.</p>
          </div>
        </div>
      </section>

      <section className="rounded-[7px] border border-header-muted bg-white p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#edf2ff] text-[11px] font-bold text-primary">i</span>
          <div className="min-w-0">
            <h2 className="text-[13px] font-semibold text-slate-900">Understanding the audit trail</h2>
            <p className="mt-0.5 text-[11px] leading-5 text-slate-500">Each entry captures who performed an action, what area of the platform it affected, the result, and the request context available at the time.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 xl:grid-cols-4">
          <div><p className="text-[10px] font-semibold text-slate-800">Actor & role</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Identifies the actor category and role associated with the recorded action.</p></div>
          <div><p className="text-[10px] font-semibold text-slate-800">Module & resource</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Shows the platform area and the resource type or identifier affected.</p></div>
          <div><p className="text-[10px] font-semibold text-slate-800">Status & severity</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Separates the event outcome from its assigned review classification.</p></div>
          <div><p className="text-[10px] font-semibold text-slate-800">Request context</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Includes available IP, request ID, event ID and before/after values.</p></div>
        </div>
      </section>

      <section className="overflow-hidden rounded-[7px] border border-header-muted bg-white">
        <div className="flex flex-col gap-3 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[13px] font-semibold text-slate-900">Audit event explorer</h2>
            <p className="mt-0.5 text-[11px] text-slate-500">Search, filter and inspect individual event records</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="relative min-w-0 sm:w-[230px]">
              <HugeiconsIcon icon={Search} size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search events, actor, IP..." aria-label="Search audit events" className="!m-0 h-8! w-full! rounded-[6px]! border-header-muted! !pl-8 !text-xs text-slate-800 placeholder:!text-slate-400 focus:!border-primary-light" />
            </div>
            <select aria-label="Filter by module" value={moduleFilter} onChange={(event) => { setModuleFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All modules</option>{modules.map((module) => <option key={module} value={module}>{module}</option>)}
            </select>
            <select aria-label="Filter by severity" value={severityFilter} onChange={(event) => { setSeverityFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All severity</option><option value="elevated">Elevated severity</option>{["INFO", "WARNING", "MEDIUM", "HIGH", "CRITICAL"].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <select aria-label="Filter by status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light">
              <option value="all">All statuses</option>{["SUCCESS", "FAILED", "FAILURE", "ERROR", "PENDING"].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
            <button type="button" onClick={resetFilters} className="flex h-8 items-center justify-center gap-1.5 rounded-[6px] border border-header-muted px-2.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50"><HugeiconsIcon icon={Refresh} size={14} /> Reset</button>
          </div>
        </div>

        {error ? <div className="px-5 py-12 text-center"><p className="text-[13px] font-semibold text-slate-800">Audit logs could not be loaded</p><p className="mt-1 text-[11px] text-slate-500">{error}</p></div> : <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-3 py-2">
            <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500"><span className="font-semibold text-slate-700">{filteredLogs.length} matching events</span><span>•</span><span>{modules.length} modules represented</span></div>
            <span className="text-[10px] text-slate-400">Select a row's details control to inspect the event payload</span>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead className="bg-slate-50"><tr>{["Event", "Actor", "Module / Action", "Resource", "Severity", "Status", "Date & time", ""].map((heading) => <th key={heading || "details"} scope="col" className="whitespace-nowrap border-b border-header-muted px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.06em] text-slate-700">{heading}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {visibleLogs.map((log) => {
                  const rowId = log.id ?? log.event_id;
                  const isExpanded = expandedId === rowId;
                  return <React.Fragment key={rowId}>
                    <tr className="h-[58px] transition-colors hover:bg-slate-50/70">
                      <td className="px-3 py-2"><p className="font-mono text-[10px] text-slate-700">#{log.id ?? "—"}</p><p className="mt-0.5 max-w-[125px] truncate text-[9px] text-slate-400" title={log.event_id}>{log.event_id || "Event ID unavailable"}</p></td>
                      <td className="px-3 py-2"><p className="text-[11px] font-semibold text-slate-800">{log.actor_type || "System"}</p><p className="mt-0.5 text-[10px] text-slate-500">{log.actor_role || "—"}</p></td>
                      <td className="px-3 py-2"><p className="text-[11px] font-semibold text-slate-800">{log.module || "—"}</p><p className="mt-0.5 text-[10px] text-slate-500">{log.action || "—"}</p></td>
                      <td className="px-3 py-2"><p className="text-[11px] font-medium text-slate-700">{log.resource_type || "—"}</p><p className="mt-0.5 text-[10px] text-slate-500">{log.resource_id || "No resource ID"}</p></td>
                      <td className="px-3 py-2"><span className={`text-[10px] font-semibold ${severityClass(log.severity)}`}>{log.severity || "INFO"}</span></td>
                      <td className="px-3 py-2"><span className={`inline-flex rounded-full border px-2 py-1 text-[9px] font-semibold ${statusClass(log.status)}`}>{log.status || "UNKNOWN"}</span></td>
                      <td className="whitespace-nowrap px-3 py-2 text-[10px] text-slate-600">{formatDate(log.created_at)}</td>
                      <td className="px-3 py-2"><button type="button" onClick={() => setExpandedId(isExpanded ? null : rowId)} aria-label={isExpanded ? "Hide event details" : "Show event details"} aria-expanded={isExpanded} className="flex h-7 w-7 items-center justify-center rounded-[6px] text-slate-500 hover:bg-slate-100"><HugeiconsIcon icon={ArrowDown01Icon} size={15} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} /></button></td>
                    </tr>
                    {isExpanded && <tr className="bg-slate-50/70"><td colSpan={8} className="px-4 py-3"><div className="grid gap-3 md:grid-cols-3">
                      <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Request context</p><p className="text-[11px] text-slate-700">IP address: {log.ip_address || "—"}</p><p className="mt-1 break-all text-[10px] text-slate-500">Request ID: {log.request_id || "—"}</p><p className="mt-1 break-all text-[10px] text-slate-500">Event ID: {log.event_id || "—"}</p></div>
                      <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Previous values</p><pre className="max-h-36 overflow-auto whitespace-pre-wrap break-words rounded-[6px] border border-slate-200 bg-white p-2 text-[10px] text-slate-600">{JSON.stringify(log.old_values ?? {}, null, 2)}</pre></div>
                      <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">New values / metadata</p><pre className="max-h-36 overflow-auto whitespace-pre-wrap break-words rounded-[6px] border border-slate-200 bg-white p-2 text-[10px] text-slate-600">{JSON.stringify({ new_values: log.new_values ?? {}, event_metadata: log.event_metadata ?? {} }, null, 2)}</pre></div>
                    </div></td></tr>}
                  </React.Fragment>;
                })}
                {visibleLogs.length === 0 && <tr><td colSpan={8} className="px-5 py-12 text-center text-xs text-slate-500">{logs.length ? "No audit events match the selected filters." : "No audit events have been recorded yet."}</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-slate-600">Showing <span className="font-semibold text-slate-800">{filteredLogs.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredLogs.length)}</span> of <span className="font-semibold text-slate-800">{filteredLogs.length}</span> filtered events <span className="text-slate-400">({pagination?.total ?? logs.length} total reported)</span></p>
            <div className="flex items-center justify-between gap-1 sm:justify-start"><button type="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40">Previous</button><span className="px-2 text-[11px] font-semibold text-slate-700">{page} / {pageCount}</span><button type="button" disabled={page >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40">Next</button></div>
          </div>
        </>}
      </section>
    </div>
  );
};
export default AuditLogsOverview;
