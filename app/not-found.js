import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7fc] px-4 py-10 text-[#101d43]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-36 h-80 w-80 rounded-full bg-[#dce8ff] opacity-70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#e5edfc] opacity-80 blur-3xl"
      />

      <div className="relative w-full max-w-xl">
        <Link
          href="/"
          className="mx-auto mb-7 flex w-fit items-center gap-2.5 rounded-full px-3 py-2 text-sm font-bold tracking-tight text-[#082b70] transition hover:bg-white/70"
          aria-label="MediCore home"
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf1ff] text-[#2256da]">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          MediCore
        </Link>

        <section className="rounded-[10px] border border-[#dce5f3] bg-white px-6 py-10 text-center shadow-[0_12px_36px_rgba(15,42,90,.08)] sm:px-12 sm:py-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf1ff] text-[#2256da]">
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
              <path
                d="M3.75 20.25V7.5L12 3.75l8.25 3.75v12.75H3.75Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M9 20.25v-6h6v6M8 9.75h.01M16 9.75h.01"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-6 text-[12px] font-bold uppercase tracking-[.16em] text-[#2256da]">
            Error 404
          </p>
          <h1 className="mt-2 text-3xl! font-bold tracking-tight text-[#101d43] sm:text-4xl!">
            We can’t find that page
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
            The page may have moved, or the link might be incorrect. Let’s get
            you back to somewhere useful.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-[6px] bg-[#2256da] px-5 text-sm font-semibold text-white transition hover:bg-[#1749b5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2256da]"
            >
              Back to home
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#dce5f3] bg-white px-5 text-sm font-semibold text-[#17244a] transition hover:bg-[#f4f7fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2256da]"
            >
              Go to sign in
            </Link>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">
          Healthcare operations, connected.
        </p>
      </div>
    </main>
  );
}
