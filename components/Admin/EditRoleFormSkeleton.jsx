import React from "react";

const Block = ({ className = "", style }) => <div style={style} className={`animate-pulse rounded-[4px] bg-slate-200 ${className}`} />;

export default function EditRoleFormSkeleton() {
  return (
    <main role="status" aria-label="Loading edit role form" aria-busy="true" className="mx-auto flex w-full max-w-[1500px] flex-col gap-3 pb-8">
      <span className="sr-only">Loading edit role form...</span>
      <div className="flex items-center justify-between gap-3"><div className="space-y-2"><Block className="h-3 w-36" /><Block className="h-5 w-40" /></div><Block className="h-8 w-28 rounded-[6px]" /></div>
      <section className="rounded-[6px] border border-header-muted bg-white p-4">
        <div className="mb-3 flex items-center border-b border-header-muted pb-2"><Block className="mr-2 h-5 w-1" /><Block className="h-3 w-32" /></div>
        <div className="grid gap-3 md:grid-cols-2">
          {[0,1,2].map((item)=><div key={item} className="space-y-2"><Block className="h-3 w-24" /><Block className="h-8 w-full rounded-[6px]" /></div>)}
          <div className="space-y-2 md:col-span-2"><Block className="h-3 w-20" /><Block className="h-16 w-full rounded-[6px]" /></div>
        </div>
      </section>
      <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-header-muted p-4 lg:flex-row lg:items-center"><div className="space-y-1.5"><Block className="h-3 w-36" /><Block className="h-2.5 w-56" /></div><div className="flex flex-wrap gap-2"><Block className="h-8 w-48 rounded-[6px]" /><Block className="h-8 w-20 rounded-[6px]" /><Block className="h-8 w-20 rounded-[6px]" /></div></div>
        <div className="flex justify-between border-b border-header-muted bg-slate-50/70 px-4 py-3"><Block className="h-3 w-24" /><Block className="h-3 w-32" /></div>
        <div className="overflow-x-auto"><div className="min-w-[700px]"><div className="flex h-10 items-center gap-5 border-b border-header-muted bg-slate-50 px-4">{[100,65,65,65,65,45].map((width,index)=><Block key={index} className="h-2.5" style={{width}} />)}</div>{Array.from({length:7}).map((_,row)=><div key={row} className="flex h-12 items-center gap-5 border-b border-slate-100 px-4"><div className="w-[100px] space-y-1.5"><Block className="h-2.5 w-20" /><Block className="h-2 w-14" /></div>{[0,1,2,3,4].map((cell)=><Block key={cell} className="h-3 w-8" />)}</div>)}</div></div>
      </section>
      <div className="flex items-center justify-between border border-header-muted bg-white px-4 py-3"><Block className="h-3 w-56" /><div className="flex gap-2"><Block className="h-8 w-20 rounded-[6px]" /><Block className="h-8 w-28 rounded-[6px]" /></div></div>
    </main>
  );
}
