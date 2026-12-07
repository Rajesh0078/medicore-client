import React from "react";

export const value = (obj, ...keys) => {
  for (const key of keys) {
    const found = key.split(".").reduce((current, part) => current?.[part], obj);
    if (found !== undefined && found !== null && found !== "") return found;
  }
  return null;
};
export const formatLabel = (input) => input ? String(input).replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase()) : "—";
export const formatDate = (input) => {
  if (!input) return "—";
  const parsed = new Date(input);
  return Number.isNaN(parsed.getTime()) ? String(input) : new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
};
export function Panel({ title, action, children, className = "" }) {
  return <section className={`min-w-0 rounded-[6px] border border-header-muted bg-white ${className}`}>
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-header-muted px-4">
      <h2 className="border-l-[3px] border-primary-light pl-2.5 text-xs font-bold uppercase tracking-wide text-slate-700">{title}</h2>
      {action}
    </div>
    <div className="p-4">{children}</div>
  </section>;
}
export function PageIntro({ eyebrow = "ORGANIZATION WORKSPACE", title, description, action }) {
  return <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
    <div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary-light">{eyebrow}</p><h1 className="mt-1 text-base font-semibold text-slate-900">{title}</h1><p className="mt-1 max-w-3xl text-xs leading-5 text-slate-500">{description}</p></div>
    {action ? <div className="shrink-0">{action}</div> : null}
  </div>;
}
export function MetricCard({ label, count, note, tone = "blue" }) {
  const tones = { blue: "border-l-blue-500", indigo: "border-l-indigo-500", emerald: "border-l-emerald-500", amber: "border-l-amber-500" };
  return <div className={`rounded-[6px] border border-header-muted border-l-[3px] bg-white px-4 py-3 ${tones[tone] || tones.blue}`}>
    <p className="text-[11px] font-semibold text-slate-600">{label}</p><p className="mt-1 text-xl font-semibold text-slate-900">{count ?? "—"}</p><p className="mt-1 text-[10px] text-slate-500">{note}</p>
  </div>;
}
export function EmptyState({ title, detail, icon = "—" }) {
  return <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
    <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-slate-100 text-lg font-semibold text-slate-500">{icon}</span>
    <h3 className="mt-3 text-xs font-semibold text-slate-800">{title}</h3><p className="mt-1 max-w-md text-[11px] leading-5 text-slate-500">{detail}</p>
  </div>;
}
export function FieldGrid({ rows, columns = "sm:grid-cols-2 xl:grid-cols-3" }) {
  return <dl className={`grid grid-cols-1 gap-x-8 ${columns}`}>
    {rows.map(([name, content]) => <div key={name} className="min-w-0 border-b border-slate-100 py-3"><dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500">{name}</dt><dd className="mt-1 break-words text-xs font-medium text-slate-800">{content || "—"}</dd></div>)}
  </dl>;
}
export function DataTable({ columns, rows, emptyTitle, emptyDetail, rowKey = "id" }) {
  if (!Array.isArray(rows) || rows.length === 0) return <EmptyState title={emptyTitle} detail={emptyDetail} />;
  return <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left">
    <thead><tr className="border-b border-header-muted bg-slate-50">{columns.map((column) => <th key={column.label} className="px-3 py-3 text-[10px] font-bold uppercase tracking-wide text-slate-600">{column.label}</th>)}</tr></thead>
    <tbody className="divide-y divide-slate-100">{rows.map((row, index) => <tr key={value(row, rowKey, "id", "uuid") ?? index} className="hover:bg-slate-50/70">{columns.map((column) => <td key={column.label} className="px-3 py-3 text-xs text-slate-700">{column.render ? column.render(row) : (value(row, ...(column.keys || [column.key])) ?? "—")}</td>)}</tr>)}</tbody>
  </table></div>;
}
export function StatusPill({ status }) {
  const raw = String(status || "").toLowerCase();
  const style = ["active", "enabled", "approved", "completed"].includes(raw) ? "bg-emerald-50 text-emerald-800" : ["pending", "trial", "under_review"].includes(raw) ? "bg-amber-50 text-amber-800" : ["suspended", "inactive", "disabled", "failed", "expired"].includes(raw) ? "bg-rose-50 text-rose-800" : "bg-slate-100 text-slate-700";
  return <span className={`inline-flex rounded-[4px] px-2 py-1 text-[10px] font-semibold ${style}`}>{formatLabel(status)}</span>;
}
