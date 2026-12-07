import Link from "next/link";
import React from "react";

export default function OrganizationNotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-lg rounded-[6px] border border-header-muted bg-white px-6 py-10 text-center sm:px-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[6px] border border-slate-200 bg-slate-50 text-slate-600">
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
            <path d="M3.75 20.25V7.5L12 3.75l8.25 3.75v12.75H3.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M9 20.25v-6h6v6M8 9.75h.01M16 9.75h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Organization workspace
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          Organization not found
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600">
          We couldn’t find an organization matching this code. It may have been
          removed, the code may be incorrect, or you may not have access to it.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <Link
            href="/admin/organizations"
            className="inline-flex h-9 items-center justify-center rounded-[6px] border border-header-muted px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to organizations
          </Link>
          <Link
            href="/admin/overview"
            className="inline-flex h-9 items-center justify-center rounded-[6px] bg-primary-light px-4 text-xs font-semibold text-white transition hover:opacity-90"
          >
            Go to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
