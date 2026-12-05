import React from "react";

const SkeletonBlock = ({ className = "", style }) => (
  <div style={style} className={`animate-pulse rounded-[4px] bg-slate-200 ${className}`} />
);

export default function OrganizationsOverviewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading organizations overview"
      aria-busy="true"
      className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 pb-8"
    >
      <span className="sr-only">Loading organizations overview...</span>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <section
            key={item}
            className="flex h-26 items-center justify-between rounded-[6px] border border-header-muted border-l-[3px] bg-white px-4 py-3"
          >
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-3 w-32" />
              <SkeletonBlock className="h-7 w-16" />
              <SkeletonBlock className="h-2.5 w-28" />
            </div>
            <SkeletonBlock className="h-8 w-8 rounded-[6px]" />
          </section>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="w-full space-y-2">
          <SkeletonBlock className="h-4 w-36" />
          <SkeletonBlock className="h-3 w-72 max-w-full" />
        </div>
        <SkeletonBlock className="h-7 w-20 shrink-0 rounded-[6px]" />
      </div>

      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="flex flex-col gap-2.5 border-b border-header-muted p-2.5 lg:flex-row lg:items-center lg:justify-between">
          <SkeletonBlock className="h-8 w-full max-w-sm rounded-[6px]" />
          <div className="flex flex-wrap gap-1.5">
            {[0, 1, 2, 3, 4].map((item) => (
              <SkeletonBlock key={item} className="h-8 w-[92px] rounded-[6px]" />
            ))}
            <SkeletonBlock className="h-4 w-16 self-center" />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <table className="w-full min-w-[1120px] border-collapse text-left">
            <thead className="bg-slate-50">
              <tr>
                {[150, 112, 130, 100, 110, 65, 75].map((width, index) => (
                  <th key={index} className="border-b border-header-muted px-3 py-3">
                    <SkeletonBlock className="h-2.5" style={{ width }} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Array.from({ length: 7 }).map((_, rowIndex) => (
                <tr key={rowIndex} className="h-12">
                  {Array.from({ length: 7 }).map((__, cellIndex) => (
                    <td key={cellIndex} className="px-3 py-3">
                      {cellIndex === 0 ? (
                        <div className="flex items-center gap-2.5">
                          <SkeletonBlock className="h-8 w-8 shrink-0 rounded-[6px]" />
                          <div className="space-y-1.5">
                            <SkeletonBlock className="h-2.5 w-28" />
                            <SkeletonBlock className="h-2 w-20" />
                          </div>
                        </div>
                      ) : (
                        <SkeletonBlock className={`h-2.5 ${cellIndex === 5 ? "w-14 rounded-full" : "w-24"}`} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
          <SkeletonBlock className="h-3 w-36" />
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-7 w-16 rounded-[6px]" />
            <SkeletonBlock className="h-3 w-8" />
            <SkeletonBlock className="h-7 w-12 rounded-[6px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
