"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useTenant } from "./TenantContext";

const navigation = [
  { label: "Overview", key: "overview", mark: "OV" },
  { label: "Facilities", key: "facilities", mark: "FA" },
  { label: "Departments", key: "departments", mark: "DE" },
  { label: "Users", key: "users", mark: "US" },
  { label: "Roles & permissions", key: "roles-permissions", mark: "RP" },
  { label: "Activity", key: "activity", mark: "AC" },
  { label: "Settings", key: "settings", mark: "ST" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { organization, subdomain } = useTenant();
  const name = organization?.legal_name || organization?.name || "Organization";
  const shortName = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const currentSection = searchParams.get("section") || "overview";

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col border-r border-slate-200 bg-white lg:flex">
      <Link href={`/s/${encodeURIComponent(subdomain)}`} className="flex h-[68px] items-center gap-3 border-b border-slate-100 px-5">
        <span className="relative flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#041d51] text-sm font-bold text-white">M</span>
        <span>
          <span className="block text-[15px] font-bold tracking-tight text-slate-900">MediCore</span>
          <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">Healthcare operations</span>
        </span>
      </Link>
      <div className="mx-3 mt-5 flex items-center gap-3 rounded-[7px] border border-slate-200 bg-slate-50 p-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#e8efff] text-xs font-bold text-[#2256da]">{shortName || "OR"}</span>
        <span className="min-w-0">
          <span className="block truncate text-xs font-semibold text-slate-800">{name}</span>
          <span className="mt-0.5 block text-[10px] text-slate-500">Organization</span>
        </span>
      </div>
      <div className="px-5 pb-2 pt-7 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</div>
      <nav aria-label="Organization navigation" className="flex-1 space-y-1 overflow-y-auto px-3">
        {navigation.map((item) => {
          const href = item.key === "overview"
            ? `/s/${encodeURIComponent(subdomain)}`
            : `/s/${encodeURIComponent(subdomain)}?section=${item.key}`;
          const active = currentSection === item.key && pathname === `/s/${subdomain}`;
          return (
            <Link key={item.key} href={href} aria-current={active ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-[6px] px-3 text-xs transition-colors ${active ? "bg-[#eef3ff] font-semibold text-[#2256da]" : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}>
              <span className={`flex h-6 w-6 items-center justify-center rounded-[5px] text-[9px] font-bold ${active ? "bg-white text-[#2256da]" : "bg-slate-100 text-slate-500"}`}>{item.mark}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <div className="rounded-[6px] bg-[#f7f9fc] px-3 py-3">
          <p className="text-[10px] font-semibold text-slate-700">Need assistance?</p>
          <p className="mt-1 text-[10px] leading-4 text-slate-500">Contact your MediCore platform administrator.</p>
        </div>
        <p className="mt-4 text-[9px] text-slate-400">MediCore · Organization portal</p>
      </div>
    </aside>
  );
}
