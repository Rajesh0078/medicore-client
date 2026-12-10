"use client";

import Link from "next/link";
import { useTenant } from "./TenantContext";

export default function Header() {
  const { organization } = useTenant();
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
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-7">
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Organization workspace
        </p>
        <h1 className="truncate text-sm font-semibold text-slate-900">
          {organizationName}
        </h1>
      </div>
      <div className="flex items-center gap-3">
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
        <Link
          href="/admin/login"
          className="hidden rounded-[6px] border border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 md:inline-flex"
        >
          Sign out
        </Link>
      </div>
    </header>
  );
}
