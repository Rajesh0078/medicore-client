"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTenant } from "./TenantContext";

const links = [
  ["overview", "Overview"],
  ["facilities", "Facilities"],
  ["departments", "Departments"],
  ["users", "Users"],
  ["roles-permissions", "Roles"],
  ["activity", "Activity"],
  ["settings", "Settings"],
];

export default function Header() {
  const { organization, subdomain } = useTenant();
  const searchParams = useSearchParams();
  const currentSection = searchParams.get("section") || "overview";
  const organizationName =
    organization?.legal_name || organization?.name || "Organization";
  const initials = organizationName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7">
      <div className="flex min-h-[68px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Organization workspace
          </p>
          <h1 className="truncate text-sm font-semibold text-slate-900">
            {organizationName}
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-right sm:block">
            <span className="block text-xs font-semibold text-slate-800">Workspace</span>
            <span className="block text-[10px] text-slate-500">Organization portal</span>
          </span>
          <div
            aria-label={organizationName}
            title={organizationName}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf0ff] text-xs font-bold text-[#2256da]"
          >
            {initials || "OR"}
          </div>
        </div>
      </div>
      <nav aria-label="Organization mobile navigation" className="-mx-1 flex gap-1 overflow-x-auto pb-2 lg:hidden">
        {links.map(([key, label]) => (
          <Link
            key={key}
            href={key === "overview" ? `/s/${encodeURIComponent(subdomain)}` : `/s/${encodeURIComponent(subdomain)}?section=${key}`}
            aria-current={currentSection === key ? "page" : undefined}
            className={`shrink-0 rounded-[6px] px-3 py-2 text-[10px] font-semibold ${currentSection === key ? "bg-[#eef3ff] text-[#2256da]" : "text-slate-500 hover:bg-slate-50"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
