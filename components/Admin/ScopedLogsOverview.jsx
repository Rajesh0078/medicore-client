"use client";

import React, { useMemo, useState } from "react";

const CONFIG = {
  activity: {
    title: "Activity log explorer",
    description: "Administrative actions and configuration changes recorded across the platform.",
    badge: "ACTIVITY",
    empty: "No activity records match the selected filters.",
    scope: () => true,
    columns: ["Actor", "Activity", "Module", "Resource", "Outcome", "Date & time"],
  },
  access: {
    title: "Access log explorer",
    description: "Authorization-related actions and resource access decisions recorded in the audit trail.",
    badge: "ACCESS",
    empty: "No access-related audit records were found in the loaded results.",
    scope: (log) => /access|permission|authori[sz]|role|login|session/i.test([log.module, log.action, log.resource_type].join(" ")),
    columns: ["Actor", "Access action", "Resource", "Source IP", "Outcome", "Date & time"],
  },
  system: {
    title: "System event explorer",
    description: "System-attributed events and background or integration operations captured in the audit trail.",
    badge: "SYSTEM",
    scope: (log) => /system|background|integration|scheduler|job|migration/i.test([log.actor_type, log.module, log.action, log.resource_type].join(" ")),
    columns: ["Source", "Event", "Module", "Resource", "Severity", "Date & time"],
  },
};

const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(date);
};
const norm = (value) => String(value ?? "").toLowerCase();
const outcomeClass = (value) => {
  const status = norm(value);
  if (status === "success") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (["failed", "failure", "error", "denied"].includes(status)) return "border-rose-200 bg-rose-50 text-rose-700";
  return "border-slate-200 bg-slate-50 text-slate-600";
};
const severityClass = (value) => {
  const severity = norm(value);
  if (["critical", "high"].includes(severity)) return "text-rose-700";
  if (["warning", "medium"].includes(severity)) return "text-amber-700";
  return "text-slate-600";
};

export default function ScopedLogsOverview({ variant, logs = [], pagination, error }) {
  const config = CONFIG[variant];
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [severity, setSeverity] = useState("all");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(null);
  const pageSize = 10;

  const scoped = useMemo(() => logs.filter(config.scope), [logs, config]);
  const filtered = useMemo(() => scoped.filter((log) => {
    const haystack = [log.actor_type, log.actor_role, log.module, log.action, log.resource_type, log.resource_id, log.ip_address, log.event_id, log.request_id].map(norm).join(" ");
    return (!search || haystack.includes(search.toLowerCase())) &&
      (status === "all" || norm(log.status) === status) &&
      (severity === "all" || norm(log.severity) === severity);
  }), [scoped, search, status, severity]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const successful = scoped.filter((log) => norm(log.status) === "success").length;
  const failed = scoped.filter((log) => ["failed", "failure", "error", "denied"].includes(norm(log.status))).length;
  const elevated = scoped.filter((log) => ["warning", "medium", "high", "critical"].includes(norm(log.severity))).length;
  const modules = Object.entries(scoped.reduce((acc, log) => {
    const key = log.module || "Unspecified";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxModule = Math.max(1, ...modules.map(([, count]) => count));
  const reset = () => { setSearch(""); setStatus("all"); setSeverity("all"); setPage(1); };

  const cells = (log) => variant === "activity"
    ? [<><b>{log.actor_type || "System"}</b><small>{log.actor_role || "Role unavailable"}</small></>, <><b>{log.action || "Action unavailable"}</b><small>{log.event_id || "Event ID unavailable"}</small></>, log.module || "—", <><b>{log.resource_type || "—"}</b><small>{log.resource_id || "No resource ID"}</small></>, <span className={`inline-flex rounded-full border px-2 py-1 text-[9px] font-semibold ${outcomeClass(log.status)}`}>{log.status || "UNKNOWN"}</span>, dateLabel(log.created_at)]
    : variant === "access"
      ? [<><b>{log.actor_type || "Unknown actor"}</b><small>{log.actor_role || "Role unavailable"}</small></>, <><b>{log.action || "Access action"}</b><small>{log.module || "Module unavailable"}</small></>, <><b>{log.resource_type || "—"}</b><small>{log.resource_id || "No resource ID"}</small></>, <span className="font-mono text-[10px]">{log.ip_address || "Unavailable"}</span>, <span className={`inline-flex rounded-full border px-2 py-1 text-[9px] font-semibold ${outcomeClass(log.status)}`}>{log.status || "UNKNOWN"}</span>, dateLabel(log.created_at)]
      : [<><b>{log.actor_type || "System"}</b><small>{log.actor_role || "Automated process"}</small></>, <><b>{log.action || "System event"}</b><small>{log.event_id || "Event ID unavailable"}</small></>, log.module || "—", <><b>{log.resource_type || "—"}</b><small>{log.resource_id || "No resource ID"}</small></>, <span className={`text-[10px] font-semibold ${severityClass(log.severity)}`}>{log.severity || "INFO"}</span>, dateLabel(log.created_at)];

  return (
    <div className="space-y-4">
      <section className="rounded-[7px] border border-header-muted bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#edf2ff] text-[9px] font-bold tracking-wide text-primary">{config.badge}</span>
            <div><h2 className="text-[14px] font-semibold text-slate-900">{config.title}</h2><p className="mt-0.5 text-[11px] text-slate-500">{config.description}</p></div>
          </div>
          <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] text-slate-600">Latest record <strong className="ml-1 text-slate-800">{dateLabel(scoped[0]?.created_at)}</strong></span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
          {[["Total records", pagination?.total ?? scoped.length, "Records in current API response"], ["Successful", successful, "Recorded successful outcomes"], ["Failed / denied", failed, "Review unsuccessful actions"], ["Elevated severity", elevated, "Warning, high or critical"]].map(([label, value, note], index) => (
            <div key={label} className="rounded-[6px] border border-header-muted p-3">
              <p className="text-[10px] font-semibold text-slate-600">{label}</p><p className="mt-2 text-[24px] font-semibold leading-7 tabular-nums text-slate-900">{value}</p><p className="mt-1 text-[9px] text-slate-400">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(260px,0.75fr)]">
        <section className="min-w-0 overflow-hidden rounded-[7px] border border-header-muted bg-white">
          <div className="flex flex-col gap-2.5 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between">
            <div><h3 className="text-[13px] font-semibold text-slate-900">{config.title}</h3><p className="mt-0.5 text-[10px] text-slate-500">{filtered.length} matching records</p></div>
            <div className="flex flex-wrap gap-2">
              <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search actor, action, resource..." aria-label="Search logs" className="h-8 min-w-0 rounded-[6px] border border-header-muted px-2.5 text-[11px] outline-none focus:border-primary-light sm:w-56" />
              <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter by outcome" className="h-8 rounded-[6px] border border-header-muted bg-white px-2 text-[10px] text-slate-700"><option value="all">All outcomes</option><option value="success">Success</option><option value="failed">Failed</option><option value="denied">Denied</option></select>
              <select value={severity} onChange={(event) => { setSeverity(event.target.value); setPage(1); }} aria-label="Filter by severity" className="h-8 rounded-[6px] border border-header-muted bg-white px-2 text-[10px] text-slate-700"><option value="all">All severity</option>{["info", "warning", "medium", "high", "critical"].map((item) => <option key={item} value={item}>{item.toUpperCase()}</option>)}</select>
              <button type="button" onClick={reset} className="h-8 rounded-[6px] border border-header-muted px-2.5 text-[10px] font-medium text-slate-600 hover:bg-slate-50">Reset</button>
            </div>
          </div>
          {error ? <div role="alert" className="px-5 py-12 text-center"><p className="text-[12px] font-semibold text-slate-800">Logs could not be loaded</p><p className="mt-1 text-[11px] text-slate-500">{error}</p></div> : <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead className="bg-slate-50"><tr>{config.columns.map((heading) => <th key={heading} className="border-b border-header-muted px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.06em] text-slate-700">{heading}</th>)}<th className="border-b border-header-muted px-3 py-2.5 text-[9px] font-bold uppercase text-slate-700">Details</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((log, index) => {
                    const id = log.id ?? log.event_id ?? `${log.created_at}-${index}`;
                    const isOpen = expanded === id;
                    return <React.Fragment key={id}><tr className="h-[58px] text-[10px] text-slate-700 hover:bg-slate-50/70">{cells(log).map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2 align-middle">{React.isValidElement(cell) ? cell : <span>{cell}</span>}</td>)}<td className="px-3 py-2"><button type="button" onClick={() => setExpanded(isOpen ? null : id)} aria-expanded={isOpen} className="rounded-[5px] px-2 py-1 text-[10px] font-semibold text-primary hover:bg-blue-50">{isOpen ? "Hide" : "Details"}</button></td></tr>
                    {isOpen && <tr className="bg-slate-50/70"><td colSpan={config.columns.length + 1} className="px-4 py-3"><div className="grid gap-3 md:grid-cols-3"><div><p className="text-[9px] font-bold uppercase tracking-wide text-slate-500">Request context</p><p className="mt-1 text-[10px] text-slate-700">IP: {log.ip_address || "—"}</p><p className="mt-1 break-all text-[10px] text-slate-500">Request ID: {log.request_id || "—"}</p><p className="mt-1 break-all text-[10px] text-slate-500">Event ID: {log.event_id || "—"}</p></div><div><p className="text-[9px] font-bold uppercase tracking-wide text-slate-500">Previous values</p><pre className="mt-1 max-h-32 overflow-auto whitespace-pre-wrap break-words rounded-[5px] border border-slate-200 bg-white p-2 text-[9px]">{JSON.stringify(log.old_values ?? {}, null, 2)}</pre></div><div><p className="text-[9px] font-bold uppercase tracking-wide text-slate-500">New values / metadata</p><pre className="mt-1 max-h-32 overflow-auto whitespace-pre-wrap break-words rounded-[5px] border border-slate-200 bg-white p-2 text-[9px]">{JSON.stringify({ new_values: log.new_values ?? {}, event_metadata: log.event_metadata ?? {} }, null, 2)}</pre></div></div></td></tr>}</React.Fragment>;
                  })}
                  {!rows.length && <tr><td colSpan={config.columns.length + 1} className="px-4 py-12 text-center text-[11px] text-slate-500">{scoped.length ? config.empty : "No matching records exist in the audit data currently available."}</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"><p className="text-[10px] text-slate-500">Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} records</p><div className="flex items-center gap-2"><button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] disabled:opacity-40">Previous</button><span className="text-[10px] tabular-nums text-slate-600">Page {page} of {pageCount}</span><button type="button" disabled={page >= pageCount} onClick={() => setPage((value) => value + 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] disabled:opacity-40">Next</button></div></div>
          </>}
        </section>

        <aside className="space-y-3">
          <section className="rounded-[7px] border border-header-muted bg-white p-4"><h3 className="text-[12px] font-semibold text-slate-900">Most active modules</h3><p className="mt-0.5 text-[10px] text-slate-500">Distribution within loaded records</p><div className="mt-4 space-y-3">{modules.length ? modules.map(([name, count]) => <div key={name}><div className="mb-1 flex justify-between gap-2 text-[10px]"><span className="truncate text-slate-600">{name}</span><strong className="tabular-nums text-slate-800">{count}</strong></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#4169c8]" style={{ width: `${Math.round((count / maxModule) * 100)}%` }} /></div></div>) : <p className="py-4 text-center text-[10px] text-slate-400">No module distribution available</p>}</div><p className="mt-3 border-t border-slate-100 pt-2 text-[9px] leading-4 text-slate-400">Counts reflect only the records returned to this page.</p></section>
          <section className="rounded-[7px] border border-header-muted bg-white p-4"><h3 className="text-[12px] font-semibold text-slate-900">Record interpretation</h3><ul className="mt-3 space-y-2.5 text-[10px] leading-4 text-slate-600"><li>Review the actor, action and target resource together before drawing conclusions.</li><li>Use request and event identifiers to correlate related records.</li><li>IP addresses and metadata may be unavailable when the originating request did not provide them.</li></ul></section>
        </aside>
      </div>
    </div>
  );
}
