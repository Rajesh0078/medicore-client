export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-[calc(100vh-4rem)] bg-slate-100 px-4 pb-8 pt-6 sm:px-6 lg:px-8"
    >
      <span className="sr-only">Loading page…</span>
      <div className="mx-auto max-w-[1600px] animate-pulse space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-5 w-44 rounded-[4px] bg-slate-200" />
            <div className="h-3 w-64 max-w-full rounded-[4px] bg-slate-200" />
          </div>
          <div className="h-9 w-28 rounded-[6px] bg-slate-200" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 rounded-[6px] border border-slate-200 bg-white p-4">
              <div className="h-3 w-24 rounded-[4px] bg-slate-200" />
              <div className="mt-5 h-7 w-16 rounded-[4px] bg-slate-200" />
              <div className="mt-3 h-2 w-32 rounded-[4px] bg-slate-100" />
            </div>
          ))}
        </div>
        <div className="rounded-[6px] border border-slate-200 bg-white p-5">
          <div className="mb-6 flex items-center justify-between">
            <div className="h-4 w-36 rounded-[4px] bg-slate-200" />
            <div className="h-8 w-40 rounded-[6px] bg-slate-100" />
          </div>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="grid grid-cols-4 gap-4">
                <div className="h-3 rounded-[4px] bg-slate-100" />
                <div className="h-3 rounded-[4px] bg-slate-100" />
                <div className="h-3 rounded-[4px] bg-slate-100" />
                <div className="h-3 rounded-[4px] bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
