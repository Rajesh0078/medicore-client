import Link from "next/link";

export default function OrganizationNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-12">
      <section className="w-full max-w-md rounded-[8px] border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-lg font-bold text-rose-600">
          !
        </div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">404 · Organization not found</p>
        <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900">This workspace doesn’t exist</h1>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          The organization code or workspace address is invalid, or the organization is no longer available.
        </p>
        <Link href="/" className="mt-6 inline-flex h-9 items-center rounded-[6px] bg-[#2256da] px-4 text-xs font-semibold text-white transition hover:opacity-90">
          Back to MediCore
        </Link>
      </section>
    </main>
  );
}
