"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useTenant } from "./TenantContext";

const groups = [
  { label: "Workspace", items: [{ label: "Overview", key: "overview", icon: "◫" }] },
  { label: "Operations", items: [{ label: "Facilities", key: "facilities", icon: "▦" }, { label: "Departments", key: "departments", icon: "⊞" }, { label: "Work orders", key: "work-orders", icon: "▤" }, { label: "Preventive maintenance", key: "maintenance", icon: "◷" }] },
  { label: "People", items: [{ label: "Users", key: "users", icon: "♙" }, { label: "Roles & permissions", key: "roles-permissions", icon: "⚿" }] },
  { label: "Insights", items: [{ label: "Activity", key: "activity", icon: "⌁" }, { label: "Reports", key: "reports", icon: "▥" }] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { organization, subdomain } = useTenant();
  const [search, setSearch] = useState("");
  const name = organization?.legal_name || organization?.name || "Sunrise Healthcare";
  const initials = name.split(/\\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const currentSection = searchParams.get("section") || "overview";
  const filteredGroups = useMemo(() => groups.map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(search.toLowerCase())) })).filter((group) => group.items.length), [search]);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col border-r border-slate-200 bg-white lg:flex">
      <Link href={`/s/${encodeURIComponent(subdomain)}`} className="flex h-[72px] items-center gap-3 border-b border-slate-100 px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#041d51] text-sm font-bold text-white">M</span>
        <span><span className="block text-[15px] font-bold tracking-tight text-slate-900">MediCore</span><span className="block text-[9px] font-semibold uppercase tracking-[0.13em] text-slate-400">Healthcare operations</span></span>
      </Link>
      <div className="mx-3 mt-4 flex items-center gap-3 rounded-[7px] border border-slate-200 bg-slate-50 p-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#e8efff] text-xs font-bold text-[#2256da]">{initials || "OR"}</span>
        <span className="min-w-0"><span className="block truncate text-xs font-semibold text-slate-800">{name}</span><span className="mt-0.5 block text-[10px] text-slate-500">Organization workspace</span></span>
      </div>
      <div className="px-3 pt-5"><div className="relative"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a page..." aria-label="Filter sidebar navigation" className="h-9 w-full rounded-[6px] border border-slate-200 bg-white pl-8 pr-3 text-[11px] outline-none focus:border-[#2256da]" /></div></div>
      <nav aria-label="Organization navigation" className="mt-3 flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {filteredGroups.length ? filteredGroups.map((group) => <div key={group.label}><p className="px-3 pb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">{group.label}</p><div className="space-y-1">{group.items.map((item) => {
          const href = item.key === "overview" ? `/s/${encodeURIComponent(subdomain)}` : `/s/${encodeURIComponent(subdomain)}?section=${item.key}`;
          const active = currentSection === item.key && pathname === `/s/${subdomain}`;
          return <Link key={item.key} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-10 items-center gap-3 rounded-[6px] px-3 text-xs transition-colors ${active ? "bg-[#eef3ff] font-semibold text-[#2256da]" : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}><span className={`flex h-6 w-6 items-center justify-center rounded-[5px] text-sm ${active ? "bg-white text-[#2256da]" : "text-slate-400"}`}>{item.icon}</span>{item.label}</Link>;
        })}</div></div>) : <p className="px-3 py-4 text-[11px] text-slate-400">No matching pages.</p>}
      </nav>
      <div className="border-t border-slate-100 p-3"><div className="rounded-[6px] bg-[#f7f9fc] px-3 py-3"><div className="flex items-center gap-2"><span className="text-sm text-[#2256da]">✧</span><p className="text-[10px] font-semibold text-slate-700">MediMind assistant</p></div><p className="mt-1 text-[10px] leading-4 text-slate-500">Get quick insights across your organization.</p></div><p className="mt-3 px-1 text-[9px] text-slate-400">MediCore · v1.0</p></div>
    </aside>
  );
}
