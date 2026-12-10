import React from "react";

const Block = ({ className = "", style }) => <div style={style} className={`animate-pulse rounded-[4px] bg-slate-200 ${className}`} />;

export default function AuditLogsOverviewSkeleton() {
  return (
    <main role="status" aria-label="Loading audit logs" aria-busy="true" className="space-y-4 pb-8">
      <span className="sr-only">Loading audit logs...</span>
      <section className="rounded-[7px] border border-header-muted bg-white p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center"><div className="flex items-center gap-2"><Block className="h-8 w-8 rounded-[6px]" /><div className="space-y-1.5"><Block className="h-3 w-36" /><Block className="h-2.5 w-64 max-w-full" /></div></div><div className="flex gap-2"><Block className="h-7 w-32 rounded-[5px]" /><Block className="h-7 w-28 rounded-[5px]" /></div></div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4">{[0,1,2,3].map((item)=><div key={item} className="rounded-[6px] border border-header-muted p-3"><Block className="h-2.5 w-24" /><Block className="mt-2 h-6 w-12" /><Block className="mt-2 h-2 w-28" /></div>)}</div>
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2"><Block className="h-8 w-full rounded-[5px]" /><Block className="h-3 w-full self-end" /></div>
      </section>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <section className="min-w-0 overflow-hidden rounded-[7px] border border-header-muted bg-white">
          <div className="flex flex-col gap-3 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between"><div className="space-y-1.5"><Block className="h-3 w-36" /><Block className="h-2.5 w-52" /></div><div className="flex flex-wrap gap-2">{[150,90,90,90,56].map((width,index)=><Block key={index} className="h-8 rounded-[6px]" style={{width}} />)}</div></div>
          <div className="flex justify-between border-b border-slate-100 bg-slate-50/60 px-3 py-2"><Block className="h-2.5 w-36" /><Block className="h-2.5 w-48" /></div>
          <div className="overflow-x-auto"><div className="min-w-[900px]"><div className="flex h-10 items-center gap-5 border-b border-header-muted bg-slate-50 px-3">{[70,75,90,85,55,55,90,25].map((width,index)=><Block key={index} className="h-2.5" style={{width}} />)}</div>{Array.from({length:8}).map((_,row)=><div key={row} className="flex h-[58px] items-center gap-5 border-b border-slate-100 px-3">{[70,75,90,85,55,55,90,25].map((width,index)=><Block key={index} className="h-3" style={{width}} />)}</div>)}</div></div>
          <div className="flex items-center justify-between border-t border-header-muted px-3 py-3"><Block className="h-3 w-44" /><div className="flex gap-2"><Block className="h-8 w-20 rounded-[6px]" /><Block className="h-8 w-20 rounded-[6px]" /></div></div>
        </section>
        <aside className="space-y-3">{[0,1].map((item)=><section key={item} className="rounded-[7px] border border-header-muted bg-white p-4"><Block className="h-3 w-36" /><Block className="mt-1.5 h-2.5 w-48" />{[0,1,2,3,4].map((row)=><div key={row} className="mt-4"><div className="mb-2 flex justify-between"><Block className="h-2.5 w-24" /><Block className="h-2.5 w-8" /></div><Block className="h-1.5 w-full rounded-full" /></div>)}</section>)}</aside>
      </div>
    </main>
  );
}
