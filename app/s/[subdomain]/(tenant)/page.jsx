"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTenant } from "@/components/Tenants/TenantContext";

const facilities = [
  { name: "Sunrise Multispeciality Hospital", type: "Hospital", location: "MVP Colony, Visakhapatnam", departments: 18, staff: 86, status: "Operational", color: "emerald" },
  { name: "Sunrise City Clinic", type: "Clinic", location: "Madhurawada, Visakhapatnam", departments: 6, staff: 22, status: "Operational", color: "emerald" },
  { name: "Sunrise Diagnostics", type: "Diagnostic centre", location: "Dwaraka Nagar, Visakhapatnam", departments: 4, staff: 14, status: "Operational", color: "emerald" },
  { name: "Sunrise Pharmacy", type: "Pharmacy", location: "Madhurawada, Visakhapatnam", departments: 1, staff: 6, status: "Maintenance", color: "amber" },
];

const activities = [
  { title: "New staff member onboarded", detail: "Dr. Nisha Rao · Sunrise Multispeciality Hospital", time: "12 min ago", type: "user" },
  { title: "Preventive maintenance completed", detail: "MRI scanner · Biomedical department", time: "48 min ago", type: "maintenance" },
  { title: "Facility details updated", detail: "Sunrise City Clinic · Contact information", time: "2 hours ago", type: "facility" },
  { title: "Work order assigned", detail: "WO-2026-084 · Facilities team", time: "3 hours ago", type: "work" },
];

const tasks = [
  { id: "WO-2026-091", title: "HVAC inspection – Block B", facility: "Sunrise Multispeciality Hospital", due: "Today", priority: "High" },
  { id: "WO-2026-088", title: "Generator routine service", facility: "Sunrise City Clinic", due: "Tomorrow", priority: "Medium" },
  { id: "PM-2026-042", title: "Fire safety equipment audit", facility: "Sunrise Diagnostics", due: "12 Dec", priority: "Low" },
];

const metrics = [
  { label: "Total facilities", value: "04", delta: "Across 3 facility types", icon: "▦" },
  { label: "Active staff", value: "128", delta: "+8 this month", icon: "♙" },
  { label: "Departments", value: "29", delta: "Across all facilities", icon: "⊞" },
  { label: "Open work orders", value: "12", delta: "3 require attention", icon: "▤" },
];

export default function OrganizationPortalPage() {
  const { organization } = useTenant();
  const searchParams = useSearchParams();
  const section = searchParams.get("section") || "overview";
  const sectionTitle = section === "overview" ? "Overview" : section.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  const today = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());

  if (section !== "overview") {
    return <main><div className="mb-6"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Organization workspace</p><h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">{sectionTitle}</h1><p className="mt-1 text-xs text-slate-500">This workspace module is part of the demo and will be connected to the relevant workflows later.</p></div><section className="rounded-[6px] border border-slate-200 bg-white p-8 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-xl text-[#2256da]">✧</div><h2 className="mt-3 text-sm font-semibold text-slate-800">{sectionTitle} workspace</h2><p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">The navigation is ready. This module will be implemented in a later phase.</p></section></main>;
  }

  return (
    <main className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Organization workspace / Overview</p><h1 className="mt-1 text-[22px] font-bold tracking-tight text-slate-900">{organization?.legal_name || "Sunrise Healthcare Group"}</h1><p className="mt-1 text-xs text-slate-500">Here’s what’s happening across your organization today.</p></div>
        <div className="flex items-center gap-2 text-[10px] text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-500" /> All systems operational <span className="mx-1 text-slate-300">·</span>{today}</div>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => <article key={metric.label} className="rounded-[6px] border border-slate-200 bg-white p-4"><div className="flex items-start justify-between"><p className="text-[11px] font-medium text-slate-500">{metric.label}</p><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#eef3ff] text-sm text-[#2256da]">{metric.icon}</span></div><p className="mt-3 text-[25px] font-bold tracking-tight text-slate-900">{metric.value}</p><p className={`mt-1 text-[10px] ${index === 1 ? "text-emerald-600" : "text-slate-400"}`}>{metric.delta}</p></article>)}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)]">
        <div className="overflow-hidden rounded-[6px] border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Facilities overview</h2><p className="mt-1 text-[10px] text-slate-400">A snapshot of all registered locations</p></div><span className="rounded-full bg-[#eef3ff] px-2.5 py-1 text-[10px] font-semibold text-[#2256da]">4 facilities</span></div>
          <div className="divide-y divide-slate-100">{facilities.map((facility) => <div key={facility.name} className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"><div className="flex min-w-0 items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-sm text-slate-600">▦</span><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-800">{facility.name}</p><p className="mt-1 truncate text-[10px] text-slate-400">{facility.type} · {facility.location}</p></div></div><div className="flex items-center gap-5 pl-12 sm:pl-0"><div><p className="text-xs font-semibold text-slate-700">{facility.departments}</p><p className="text-[9px] text-slate-400">Departments</p></div><div><p className="text-xs font-semibold text-slate-700">{facility.staff}</p><p className="text-[9px] text-slate-400">Staff</p></div><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${facility.color === "emerald" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{facility.status}</span></div></div>)}</div>
          <div className="border-t border-slate-100 px-4 py-3"><Link href="?section=facilities" className="text-[10px] font-semibold text-[#2256da] hover:underline">View facilities <span aria-hidden="true">→</span></Link></div>
        </div>

        <div className="rounded-[6px] border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-4 py-4"><h2 className="text-sm font-semibold text-slate-900">Operations snapshot</h2><p className="mt-1 text-[10px] text-slate-400">Current workload across your organization</p></div>
          <div className="space-y-4 p-4"><div><div className="flex items-center justify-between"><span className="text-[11px] text-slate-600">Work orders completed</span><span className="text-xs font-bold text-slate-800">76%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[76%] rounded-full bg-[#2256da]" /></div><p className="mt-1 text-[9px] text-slate-400">38 of 50 this month</p></div><div><div className="flex items-center justify-between"><span className="text-[11px] text-slate-600">Preventive maintenance</span><span className="text-xs font-bold text-slate-800">89%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[89%] rounded-full bg-emerald-500" /></div><p className="mt-1 text-[9px] text-slate-400">24 of 27 scheduled tasks</p></div><div className="grid grid-cols-2 gap-2 pt-1"><div className="rounded-[6px] bg-amber-50 p-3"><p className="text-lg font-bold text-amber-700">03</p><p className="text-[9px] text-amber-700">High priority</p></div><div className="rounded-[6px] bg-[#f3f6ff] p-3"><p className="text-lg font-bold text-[#2256da]">09</p><p className="text-[9px] text-[#2256da]">In progress</p></div></div></div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-[6px] border border-slate-200 bg-white"><div className="flex items-center justify-between border-b border-slate-100 px-4 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Upcoming work orders</h2><p className="mt-1 text-[10px] text-slate-400">Items that need your team’s attention</p></div><Link href="?section=work-orders" className="text-[10px] font-semibold text-[#2256da] hover:underline">View all →</Link></div><div className="divide-y divide-slate-100">{tasks.map((task) => <div key={task.id} className="flex items-center justify-between gap-3 px-4 py-3"><div className="min-w-0"><p className="text-[11px] font-semibold text-slate-800">{task.title}</p><p className="mt-1 truncate text-[10px] text-slate-400">{task.id} · {task.facility}</p></div><div className="shrink-0 text-right"><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${task.priority === "High" ? "bg-rose-50 text-rose-700" : task.priority === "Medium" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{task.priority}</span><p className="mt-1.5 text-[9px] text-slate-400">{task.due}</p></div></div>)}</div></div>
        <div className="rounded-[6px] border border-slate-200 bg-white"><div className="border-b border-slate-100 px-4 py-4"><h2 className="text-sm font-semibold text-slate-900">Recent activity</h2><p className="mt-1 text-[10px] text-slate-400">Latest updates from across your organization</p></div><div className="divide-y divide-slate-100">{activities.map((activity, index) => <div key={activity.title} className="flex gap-3 px-4 py-3"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[10px] text-[#2256da]">{["♙", "✓", "▦", "▤"][index]}</span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold text-slate-800">{activity.title}</p><p className="mt-1 truncate text-[10px] text-slate-400">{activity.detail}</p></div><span className="shrink-0 pt-0.5 text-[9px] text-slate-400">{activity.time}</span></div>)}</div></div>
      </section>
      <p className="text-center text-[9px] text-slate-400">Demo data for Sunrise Healthcare · Live organization data will be connected later</p>
    </main>
  );
}
