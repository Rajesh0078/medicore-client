"use client";

import React, { useEffect, useState } from "react";

const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
};
const titleCase = (value) => String(value || "Unknown").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
const Status = ({ value, severity = false }) => {
  const raw = String(value || "Unknown");
  const tone = severity
    ? (/critical|high/i.test(raw) ? "bg-rose-50 text-rose-700" : /medium|warning/i.test(raw) ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600")
    : (/success|active/i.test(raw) ? "bg-emerald-50 text-emerald-700" : /fail|denied|error/i.test(raw) ? "bg-rose-50 text-rose-700" : "bg-slate-100 text-slate-600");
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${tone}`}><i className="h-1.5 w-1.5 rounded-full bg-current" />{titleCase(raw)}</span>;
};
const Field = ({ label, children, mono = false }) => <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3 py-1.5 text-[11px]"><span className="text-slate-500">{label}</span><span className={`min-w-0 break-words font-medium text-slate-800 ${mono ? "font-mono text-[10px]" : ""}`}>{children || "—"}</span></div>;
const JsonPanel = ({ title, value }) => <details className="group rounded-[6px] border border-header-muted bg-white"><summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-[11px] font-semibold text-slate-800"><span>{title}</span><span className="text-slate-400 transition group-open:rotate-180">⌄</span></summary><pre className="max-h-64 overflow-auto border-t border-slate-100 bg-slate-50/70 p-3 text-[10px] leading-5 text-slate-600">{JSON.stringify(value ?? {}, null, 2)}</pre></details>;

export default function AuditLogDetailsDrawer({ log, onClose, type = "audit" }) {
  const [jsonMode, setJsonMode] = useState(false);
  useEffect(() => {
    if (!log) return;
    const onKeyDown = (event) => { if (event.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previous; };
  }, [log, onClose]);
  if (!log) return null;

  const isLogin = type === "login";
  const heading = isLogin ? (log.status === "SUCCESS" ? "Successful sign-in" : "Failed sign-in") : `${titleCase(log.resource_type || "Audit event")} ${titleCase(log.action || "Recorded")}`;
  const eventId = log.event_id || log.id || log.request_id;
  const before = log.old_values ?? log.metadata?.old_values ?? {};
  const after = log.new_values ?? log.event_metadata?.new_values ?? log.metadata?.new_values ?? log.event_metadata ?? {};
  const changes = Object.keys(before || {}).length || Object.keys(after || {}).length;

  return <div className="fixed inset-0 z-[1200] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="audit-detail-title">
    <button type="button" aria-label="Close event details" onClick={onClose} className="absolute inset-0 cursor-default bg-slate-950/35" />
    <aside className="relative z-[1] flex h-full w-full max-w-[560px] flex-col border-l border-header-muted bg-[#f8fafc] shadow-2xl">
      <header className="flex items-start justify-between gap-4 border-b border-header-muted bg-white px-5 py-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">Audit record</p><h2 id="audit-detail-title" className="mt-1 text-[16px] font-semibold text-slate-900">Audit Log Details</h2><p className="mt-1 text-[11px] text-slate-500">Complete event context and recorded metadata</p></div>
        <button type="button" onClick={onClose} aria-label="Close details" className="flex h-8 w-8 items-center justify-center rounded-[6px] text-xl leading-none text-slate-500 hover:bg-slate-100">×</button>
      </header>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        <section className="rounded-[7px] border border-header-muted bg-white p-3.5">
          <div className="flex items-start gap-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] text-lg ${isLogin ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"}`}>{isLogin ? "⌁" : "↗"}</span><div className="min-w-0"><h3 className="text-[13px] font-semibold text-slate-900">{heading}</h3><p className="mt-0.5 text-[10px] leading-4 text-slate-500">{isLogin ? (log.failure_reason ? titleCase(log.failure_reason) : "Authentication event recorded by the platform") : `${log.resource_type || "Resource"} details were recorded in the platform audit trail.`}</p></div></div>
          <div className="mt-3 flex flex-wrap gap-2"><Status value={isLogin ? log.status : log.status || "Recorded"} /><Status value={log.severity || "Info"} severity /></div>
        </section>

        <section className="rounded-[7px] border border-header-muted bg-white p-3.5">
          <h3 className="mb-2 text-[12px] font-semibold text-slate-900">Event information</h3>
          <Field label="Event ID" mono>{eventId}</Field>
          <Field label="Timestamp">{dateLabel(log.created_at || log.timestamp)}</Field>
          <Field label="Actor">{isLogin ? log.email : log.actor_name || log.actor_type || "System"}</Field>
          <Field label="Actor role">{log.actor_role || log.role}</Field>
          {!isLogin && <><Field label="Organization">{log.organization_name || log.organization_id}</Field><Field label="Facility">{log.facility_name || log.facility_id}</Field><Field label="Resource type">{log.resource_type}</Field><Field label="Action">{titleCase(log.action)}</Field></>}
          <Field label="Outcome"><Status value={log.status || (isLogin ? "Unknown" : "Recorded")} /></Field>
          <Field label="Severity"><Status value={log.severity || "Info"} severity /></Field>
          <Field label="IP address" mono>{log.ip_address}</Field>
          {isLogin && <><Field label="Device">{log.device_type}</Field><Field label="Browser">{log.browser}</Field><Field label="Operating system">{log.operating_system}</Field><Field label="Failure reason">{log.failure_reason ? titleCase(log.failure_reason) : "—"}</Field></>}
          {!isLogin && <><Field label="Module">{log.module}</Field><Field label="Request ID" mono>{log.request_id}</Field><Field label="User agent">{log.user_agent}</Field></>}
        </section>

        {!isLogin && <section className="rounded-[7px] border border-header-muted bg-white p-3.5">
          <div className="mb-3 flex items-center justify-between gap-2"><div><h3 className="text-[12px] font-semibold text-slate-900">Changes</h3><p className="mt-0.5 text-[10px] text-slate-500">Before and after values for this event</p></div><div className="flex rounded-[6px] border border-header-muted p-0.5"><button type="button" onClick={() => setJsonMode(false)} className={`rounded-[4px] px-2.5 py-1 text-[9px] font-semibold ${!jsonMode ? "bg-emerald-600 text-white" : "text-slate-600"}`}>Diff View</button><button type="button" onClick={() => setJsonMode(true)} className={`rounded-[4px] px-2.5 py-1 text-[9px] font-semibold ${jsonMode ? "bg-emerald-600 text-white" : "text-slate-600"}`}>JSON View</button></div></div>
          {jsonMode ? <pre className="max-h-72 overflow-auto rounded-[6px] bg-slate-50 p-3 text-[10px] leading-5 text-slate-600">{JSON.stringify({ before, after }, null, 2)}</pre> : changes ? <div className="overflow-x-auto"><table className="w-full min-w-[300px] text-left"><thead><tr className="border-b border-slate-100 text-[10px] text-slate-500"><th className="py-2 pr-2">Field</th><th className="px-2 py-2">Before</th><th className="px-2 py-2">After</th></tr></thead><tbody className="divide-y divide-slate-100">{[...new Set([...Object.keys(before || {}), ...Object.keys(after || {})])].map((key) => <tr key={key} className="text-[10px]"><td className="py-2 pr-2 font-medium text-slate-700">{key.replaceAll("_", " ")}</td><td className="px-2 py-2"><span className="rounded-[4px] bg-rose-50 px-1.5 py-1 text-rose-700">{String(before?.[key] ?? "—")}</span></td><td className="px-2 py-2"><span className="rounded-[4px] bg-emerald-50 px-1.5 py-1 text-emerald-700">{String(after?.[key] ?? "—")}</span></td></tr>)}</tbody></table></div> : <p className="rounded-[6px] bg-slate-50 px-3 py-5 text-center text-[10px] text-slate-500">No field-level changes were attached to this event.</p>}
        </section>}

        <JsonPanel title="Raw event (JSON)" value={log} />
      </div>
      <footer className="border-t border-header-muted bg-white px-5 py-3 text-[9px] text-slate-400">Event details are read-only. Values shown are supplied by the audit record.</footer>
    </aside>
  </div>;
}
