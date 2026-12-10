import React from "react";

const Block = ({ className = "", style }) => <div style={style} className={`animate-pulse rounded-[4px] bg-slate-200 ${className}`} />;

export default function RolesPermissionsWorkspaceSkeleton() {
  return (
    <main role="status" aria-label="Loading roles and permissions" aria-busy="true" className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 pb-8">
      <span className="sr-only">Loading roles and permissions...</span>
      <section className="rounded-[6px] border border-header-muted bg-white p-4"><Block className="h-5 w-52" /><Block className="mt-2 h-3 w-72 max-w-full" /></section>
      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">{[0,1,2,3].map((item)=><section key={item} className="flex items-center gap-3 rounded-[6px] border border-header-muted bg-white px-3 py-3"><Block className="h-9 w-9 rounded-[6px]" /><div className="flex-1 space-y-2"><Block className="h-2.5 w-24" /><Block className="h-5 w-12" /><Block className="h-2 w-28" /></div></section>)}</div>
      <nav className="flex gap-1 overflow-hidden rounded-[6px] border border-header-muted bg-white p-1">{[0,1,2].map((item)=><Block key={item} className="h-9 w-36 rounded-[5px]" />)}</nav>
      <div className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(320px,0.78fr)_minmax(0,1.35fr)]">
        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <div className="border-b border-header-muted p-4"><Block className="h-4 w-28" /><Block className="mt-2 h-2.5 w-52" /><div className="mt-3 flex gap-2"><Block className="h-8 flex-1 rounded-[6px]" /><Block className="h-8 w-28 rounded-[6px]" /></div></div>
          {Array.from({length:7}).map((_,item)=><div key={item} className="flex items-start gap-3 border-b border-slate-100 px-3 py-3"><Block className="h-9 w-9 rounded-[6px]" /><div className="flex-1 space-y-2"><Block className="h-3 w-32" /><Block className="h-2.5 w-full max-w-56" /><Block className="h-2 w-20" /></div></div>)}
        </section>
        <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
          <div className="flex items-center justify-between border-b border-header-muted p-4"><div className="space-y-2"><Block className="h-4 w-40" /><Block className="h-2.5 w-64" /></div><Block className="h-8 w-24 rounded-[6px]" /></div>
          <nav className="flex flex-wrap gap-2 border-b border-header-muted px-3 py-2">{[0,1,2,3].map((item)=><Block key={item} className="h-8 w-28 rounded-[5px]" />)}</nav>
          <div className="grid grid-cols-2 gap-2 border-b border-header-muted p-3 sm:grid-cols-3">{[0,1,2].map((item)=><Block key={item} className="h-14 rounded-[6px]" />)}</div>
          <div className="p-4">{Array.from({length:6}).map((_,item)=><div key={item} className="flex items-center justify-between border-b border-slate-100 py-3"><Block className="h-3 w-32" /><div className="flex gap-3"><Block className="h-3 w-10" /><Block className="h-3 w-10" /><Block className="h-3 w-10" /></div></div>)}</div>
        </section>
      </div>
    </main>
  );
}
