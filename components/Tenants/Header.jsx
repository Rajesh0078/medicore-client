"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTenant } from "./TenantContext";

const facilities = [
  { name: "Sunrise Multispeciality Hospital", type: "Hospital", location: "Visakhapatnam", status: "Operational" },
  { name: "Sunrise City Clinic", type: "Clinic", location: "Madhurawada", status: "Operational" },
  { name: "Sunrise Diagnostics", type: "Diagnostic centre", location: "Visakhapatnam", status: "Operational" },
  { name: "Sunrise Pharmacy", type: "Pharmacy", location: "Madhurawada", status: "Maintenance" },
];

export default function Header() {
  const { organization, subdomain } = useTenant();
  const [facilityOpen, setFacilityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const name = organization?.legal_name || organization?.name || "Sunrise Healthcare";
  const initials = name.split(/\\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex min-h-[72px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="min-w-0 lg:hidden">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Organization</p>
            <p className="max-w-[150px] truncate text-sm font-bold text-slate-900">{name}</p>
          </div>
          <div className="hidden min-w-0 flex-1 items-center gap-3 lg:flex">
            <div className="relative w-full max-w-[390px]">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
              <input aria-label="Search workspace" placeholder="Search anything in your workspace..." className="h-10 w-full rounded-[6px] border border-slate-200 bg-slate-50 pl-9 pr-16 text-xs text-slate-700 outline-none transition focus:border-[#2256da] focus:bg-white" />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">⌘ K</kbd>
            </div>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="relative">
              <button type="button" onClick={() => { setFacilityOpen(!facilityOpen); setProfileOpen(false); }} aria-expanded={facilityOpen} className="flex h-10 items-center gap-2 rounded-[6px] border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                <span className="text-[#2256da]">▦</span><span className="hidden sm:inline">Facilities</span><span className="text-[10px] text-slate-400">⌄</span>
              </button>
              {facilityOpen && <div className="absolute right-0 top-12 z-50 w-[290px] rounded-[7px] border border-slate-200 bg-white p-2 shadow-xl">
                <div className="px-2 py-2"><p className="text-xs font-bold text-slate-900">Your facilities</p><p className="mt-0.5 text-[10px] text-slate-400">4 locations in this organization</p></div>
                {facilities.map((facility) => <button key={facility.name} type="button" onClick={() => setFacilityOpen(false)} className="flex w-full items-start justify-between gap-2 rounded-[6px] px-2 py-2.5 text-left hover:bg-slate-50">
                  <span><span className="block text-[11px] font-semibold text-slate-700">{facility.name}</span><span className="mt-0.5 block text-[10px] text-slate-400">{facility.type} · {facility.location}</span></span>
                  <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${facility.status === "Operational" ? "bg-emerald-500" : "bg-amber-500"}`} />
                </button>)}
                <Link href={`/s/${encodeURIComponent(subdomain)}?section=facilities`} onClick={() => setFacilityOpen(false)} className="mt-1 block rounded-[6px] px-2 py-2 text-[10px] font-semibold text-[#2256da] hover:bg-[#f3f6ff]">View all facilities →</Link>
              </div>}
            </div>
            <button type="button" onClick={() => setAssistantOpen(true)} className="flex h-10 items-center gap-2 rounded-[6px] bg-[#041d51] px-3 text-xs font-semibold text-white transition hover:bg-[#0b2d70]">
              <span className="text-sm">✧</span><span className="hidden sm:inline">Ask MediMind</span><span className="sm:hidden">AI</span>
            </button>
            <div className="relative">
              <button type="button" onClick={() => { setProfileOpen(!profileOpen); setFacilityOpen(false); }} aria-expanded={profileOpen} aria-label="Open user profile menu" className="flex h-10 items-center gap-2 rounded-[6px] border border-slate-200 bg-white px-2 hover:bg-slate-50">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e8efff] text-[10px] font-bold text-[#2256da]">AK</span>
                <span className="hidden text-left sm:block"><span className="block text-[11px] font-semibold text-slate-800">Ananya Kumar</span><span className="block text-[9px] text-slate-400">Organization admin</span></span>
                <span className="hidden text-[10px] text-slate-400 sm:inline">⌄</span>
              </button>
              {profileOpen && <div className="absolute right-0 top-12 z-50 w-48 rounded-[7px] border border-slate-200 bg-white p-2 shadow-xl">
                <div className="border-b border-slate-100 px-2 py-2"><p className="text-xs font-semibold text-slate-800">Ananya Kumar</p><p className="text-[10px] text-slate-400">ananya@sunrisehealth.in</p></div>
                <Link href={`/s/${encodeURIComponent(subdomain)}?section=settings`} onClick={() => setProfileOpen(false)} className="mt-1 block rounded-[5px] px-2 py-2 text-xs text-slate-600 hover:bg-slate-50">My profile & settings</Link>
                <button type="button" onClick={() => setProfileOpen(false)} className="w-full rounded-[5px] px-2 py-2 text-left text-xs text-slate-600 hover:bg-slate-50">Sign out</button>
              </div>}
            </div>
          </div>
        </div>
      </header>
      {assistantOpen && <div className="fixed inset-0 z-[70] flex items-end justify-end bg-slate-950/20 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setAssistantOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="medimind-title" className="flex max-h-[min(680px,90vh)] w-full max-w-[410px] flex-col overflow-hidden rounded-[9px] border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#041d51] px-4 py-4 text-white"><div><p id="medimind-title" className="text-sm font-bold">✧ MediMind</p><p className="mt-0.5 text-[10px] text-blue-100">Your healthcare operations assistant</p></div><button type="button" aria-label="Close MediMind" onClick={() => setAssistantOpen(false)} className="rounded p-1 text-white/80 hover:bg-white/10">✕</button></div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4"><div className="max-w-[90%] rounded-[7px] border border-slate-200 bg-white p-3 text-xs leading-5 text-slate-600">Hello Ananya! I can help you explore organization operations, facility performance, workforce activity, and more. What would you like to know?</div><div className="flex flex-wrap gap-2">{["Show facility summary","Pending work orders","Organization activity"].map((item) => <button key={item} type="button" onClick={() => setQuestion(item)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] text-slate-600 hover:border-[#2256da] hover:text-[#2256da]">{item}</button>)}</div></div>
          <form onSubmit={(event) => { event.preventDefault(); setQuestion(""); }} className="flex gap-2 border-t border-slate-200 p-3"><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask MediMind..." className="h-10 min-w-0 flex-1 rounded-[6px] border border-slate-200 px-3 text-xs outline-none focus:border-[#2256da]" /><button type="submit" disabled={!question.trim()} className="h-10 rounded-[6px] bg-[#2256da] px-4 text-xs font-semibold text-white disabled:opacity-40">Send</button></form>
          <p className="px-3 pb-3 text-center text-[9px] text-slate-400">Demo assistant · Responses will be connected later</p>
        </section>
      </div>}
    </>
  );
}
