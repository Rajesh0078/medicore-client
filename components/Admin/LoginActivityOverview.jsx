'use client';

import { Refresh01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import React, { useMemo, useState } from 'react';

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
};
const getDevice = (agent = '') => {
  if (/ipad|tablet/i.test(agent)) return 'Tablet';
  if (/mobile|iphone|android/i.test(agent)) return 'Mobile';
  if (agent) return 'Desktop';
  return 'Unknown device';
};
const getBrowser = (agent = '') => {
  if (/edg\//i.test(agent)) return 'Edge';
  if (/chrome\//i.test(agent)) return 'Chrome';
  if (/firefox\//i.test(agent)) return 'Firefox';
  if (/safari\//i.test(agent) && !/chrome\//i.test(agent)) return 'Safari';
  return 'Browser unavailable';
};
const StatCard = ({ label, value, note, tone, icon, active, onClick }) => {
  const tones = { blue: 'bg-blue-50 text-blue-700', green: 'bg-emerald-50 text-emerald-700', red: 'bg-rose-50 text-rose-700', violet: 'bg-violet-50 text-violet-700' };
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={`min-w-0 rounded-[7px] border bg-white p-3.5 text-left transition hover:border-primary-light hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light ${active ? 'border-primary-light ring-1 ring-primary-light/30' : 'border-header-muted'}`}>
      <div className="flex items-start justify-between gap-2"><p className="text-[11px] font-semibold text-slate-600">{label}</p><span className={`flex h-8 w-8 items-center justify-center rounded-[6px] text-[10px] font-bold ${tones[tone]}`}>{icon}</span></div>
      <p className="mt-2 text-[25px] font-semibold leading-7 tabular-nums tracking-tight text-slate-900">{value}</p>
      <p className="mt-1.5 text-[10px] text-slate-500">{note}</p>
      <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">Click to filter</p>
    </button>
  );
};
const MiniBar = ({ label, value, total }) => {
  const width = total ? Math.round((value / total) * 100) : 0;
  return <div><div className="mb-1 flex justify-between text-[10px]"><span className="text-slate-600">{label}</span><span className="font-semibold tabular-nums text-slate-800">{value} <span className="font-normal text-slate-400">({width}%)</span></span></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#4169c8] transition-all" style={{ width: `${width}%` }} /></div></div>;
};

export default function LoginActivityOverview({ initialItems = [], pagination, error }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [deviceFilter, setDeviceFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const pageSize = 10;

  const filtered = useMemo(() => initialItems.filter((item) => {
    const matchesStatus = status === 'ALL' || item.status === status;
    const matchesDevice = deviceFilter === 'ALL' || getDevice(item.user_agent) === deviceFilter;
    const value = search.trim().toLowerCase();
    const matchesSearch = !value || [item.email, item.ip_address, item.role, item.user_agent, item.failure_reason, item.event_id].some((field) => String(field || '').toLowerCase().includes(value));
    return matchesStatus && matchesDevice && matchesSearch;
  }), [initialItems, search, status, deviceFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleItems = filtered.slice((page - 1) * pageSize, page * pageSize);
  const successful = initialItems.filter((item) => item.status === 'SUCCESS').length;
  const failed = initialItems.filter((item) => item.status === 'FAILED').length;
  const successRate = initialItems.length ? Math.round((successful / initialItems.length) * 100) : 0;
  const uniqueAccounts = new Set(initialItems.map((item) => item.email?.toLowerCase()).filter(Boolean)).size;
  const uniqueIPs = new Set(initialItems.map((item) => item.ip_address).filter(Boolean)).size;
  const deviceCounts = ['Desktop', 'Mobile', 'Tablet', 'Unknown device'].map((device) => ({ device, count: initialItems.filter((item) => getDevice(item.user_agent) === device).length }));
  const failedAttempts = [...initialItems].filter((item) => item.status === 'FAILED').sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 4);
  const latestAttempt = initialItems.reduce((latest, item) => {
    const date = new Date(item.created_at);
    return !Number.isNaN(date.getTime()) && (!latest || date > latest) ? date : latest;
  }, null);

  const resetFilters = () => { setSearch(''); setStatus('ALL'); setDeviceFilter('ALL'); setPage(1); };
  const setQuickStatus = (value) => { setStatus(value); setPage(1); };

  return (
    <section className="space-y-4">
      <section className="rounded-[7px] border border-header-muted bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#edf2ff] text-[11px] font-bold text-primary">SA</span>
            <div><h2 className="text-[14px] font-semibold text-slate-900">Authentication security overview</h2><p className="mt-0.5 text-[11px] text-slate-500">Monitor sign-in activity and review unusual or unsuccessful access attempts</p></div>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px]">
            <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600">Latest attempt <strong className="ml-1 text-slate-800">{latestAttempt ? formatDate(latestAttempt) : '—'}</strong></span>
            <span className="rounded-[5px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600">Unique accounts <strong className="ml-1 text-slate-800">{uniqueAccounts}</strong></span>
          </div>
        </div>
        {error && <div role="alert" className="mt-3 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700">{error}</div>}
        <div className="mt-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
          <StatCard label="Total attempts" value={pagination?.total ?? initialItems.length} note={`${initialItems.length} records loaded for analysis`} tone="blue" icon="AT" onClick={resetFilters} />
          <StatCard label="Successful sign-ins" value={successful} note={`${successRate}% of loaded attempts`} tone="green" icon="OK" active={status === 'SUCCESS'} onClick={() => setQuickStatus('SUCCESS')} />
          <StatCard label="Failed sign-ins" value={failed} note="Review failed access attempts" tone="red" icon="!" active={status === 'FAILED'} onClick={() => setQuickStatus('FAILED')} />
          <StatCard label="Unique source IPs" value={uniqueIPs} note="Across records currently loaded" tone="violet" icon="IP" onClick={() => { setSearch(''); setStatus('ALL'); setDeviceFilter('ALL'); setPage(1); }} />
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <section className="min-w-0 overflow-hidden rounded-[7px] border border-header-muted bg-white">
          <div className="flex flex-col gap-3 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between">
            <div><h2 className="text-[13px] font-semibold text-slate-900">Authentication history</h2></div>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search email, IP, browser..." aria-label="Search login activity" className="h-8! min-w-0 rounded-[6px] border border-header-muted px-3 text-[11px] text-slate-700 outline-none focus:border-primary-light sm:w-52 w-60!" />
              <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter by login status" className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light"><option value="ALL">All statuses</option><option value="SUCCESS">Successful</option><option value="FAILED">Failed</option></select>
              <select value={deviceFilter} onChange={(event) => { setDeviceFilter(event.target.value); setPage(1); }} aria-label="Filter by device" className="h-8 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-primary-light"><option value="ALL">All devices</option><option value="Desktop">Desktop</option><option value="Mobile">Mobile</option><option value="Tablet">Tablet</option><option value="Unknown device">Unknown device</option></select>
              <button type="button" onClick={resetFilters} className="h-8 rounded-[6px] border border-header-muted px-2.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                <HugeiconsIcon icon={Refresh01Icon} size={16} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 border-collapse text-left">
              <thead><tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-[0.06em] text-slate-700">{['Account', 'Device / browser', 'IP address', 'Date & time', 'Status', ''].map((heading) => <th key={heading || 'details'} className="border-b border-header-muted px-3 py-2.5">{heading}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {visibleItems.map((item) => {
                  const rowId = item.event_id || item.id;
                  const expanded = expandedId === rowId;
                  return <React.Fragment key={rowId}>
                    <tr className="text-[11px] text-slate-700 transition-colors hover:bg-slate-50/70">
                      <td className="px-3 py-3"><p className="font-semibold text-slate-800">{item.email || 'Unknown account'}</p><p className="mt-1 text-[10px] text-slate-500">{item.role || 'Role unavailable'}</p></td>
                      <td className="px-3 py-3"><p className="font-medium text-slate-800">{getDevice(item.user_agent)}</p><p className="mt-1 text-[10px] text-slate-500">{getBrowser(item.user_agent)}</p></td>
                      <td className="px-3 py-3 font-mono text-[10px]">{item.ip_address || 'Unavailable'}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-[10px]">{formatDate(item.created_at)}</td>
                      <td className="px-3 py-3"><span className={`inline-flex rounded-full border px-2 py-1 text-[9px] font-semibold ${item.status === 'SUCCESS' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>{item.status === 'SUCCESS' ? 'Successful' : 'Failed'}</span>{item.failure_reason && <p className="mt-1 max-w-[140px] text-[9px] text-rose-600">{item.failure_reason.replaceAll('_', ' ')}</p>}</td>
                      <td className="px-3 py-3"><button type="button" onClick={() => setExpandedId(expanded ? null : rowId)} aria-expanded={expanded} aria-label={expanded ? 'Hide login details' : 'View login details'} className="rounded-[5px] px-2 py-1 text-[10px] font-semibold text-primary hover:bg-blue-50">{expanded ? 'Hide' : 'Details'}</button></td>
                    </tr>
                    {expanded && <tr className="bg-slate-50/70"><td colSpan={6} className="px-4 py-3"><div className="grid gap-3 sm:grid-cols-2"><div><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Attempt details</p><p className="mt-1 text-[11px] text-slate-700">Event ID: <span className="font-mono text-[10px]">{item.event_id || item.id || '—'}</span></p><p className="mt-1 text-[11px] text-slate-700">Failure reason: {item.failure_reason || 'No failure reason recorded'}</p></div><div><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Browser user agent</p><p className="mt-1 break-all rounded-[5px] border border-slate-200 bg-white p-2 text-[10px] leading-5 text-slate-600">{item.user_agent || 'User agent unavailable'}</p></div></div></td></tr>}
                  </React.Fragment>;
                })}
                {visibleItems.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-[12px] text-slate-500">No login activity matches your filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"><p className="text-[10px] text-slate-500">Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} filtered records</p><div className="flex items-center gap-2"><button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] text-slate-700 disabled:opacity-40">Previous</button><span className="text-[10px] tabular-nums text-slate-600">Page {page} of {pageCount}</span><button type="button" disabled={page >= pageCount} onClick={() => setPage((value) => value + 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[10px] text-slate-700 disabled:opacity-40">Next</button></div></div>
        </section>

        <aside className="space-y-3">
          <section className="rounded-[7px] border border-header-muted bg-white p-4">
            <div className="flex items-center justify-between"><h3 className="text-[12px] font-semibold text-slate-900">Sign-in outcome</h3><span className="text-[10px] text-slate-400">Loaded records</span></div>
            <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-slate-100"><div className="bg-emerald-500 transition-all" style={{ width: `${successRate}%` }} /><div className="bg-rose-500 transition-all" style={{ width: `${initialItems.length ? (failed / initialItems.length) * 100 : 0}%` }} /></div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px]">
              <span className="flex items-center gap-1.5 text-slate-500"><i className="h-2 w-2 rounded-full bg-emerald-500" /> Successful <strong className="text-slate-800">{successful}</strong></span>
              <span className="flex items-center gap-1.5 text-slate-500"><i className="h-2 w-2 rounded-full bg-rose-500" /> Failed <strong className="text-slate-800">{failed}</strong></span>
              <span className="ml-auto font-semibold text-slate-700">{successRate}% success</span>
            </div>
          </section>

          <section className="rounded-[7px] border border-header-muted bg-white p-4">
            <div className="flex items-center justify-between"><h3 className="text-[12px] font-semibold text-slate-900">Device distribution</h3><span className="text-[10px] text-slate-400">{initialItems.length} attempts</span></div>
            <div className="mt-3 space-y-3">{deviceCounts.map(({ device, count }) => <MiniBar key={device} label={device} value={count} total={initialItems.length} />)}</div>
            <p className="mt-3 border-t border-slate-100 pt-2 text-[9px] leading-4 text-slate-400">Based on records currently loaded, not the full historical dataset.</p>
          </section>

          <section className="rounded-[7px] border border-header-muted bg-white p-4">
            <div className="flex items-center justify-between"><h3 className="text-[12px] font-semibold text-slate-900">Failed sign-in review</h3><span className="rounded-full bg-rose-50 px-2 py-1 text-[9px] font-semibold text-rose-700">{failed} failed</span></div>
            <p className="mt-1 text-[10px] text-slate-500">Most recent unsuccessful attempts in the loaded records</p>
            {failedAttempts.length ? <div className="mt-3 space-y-3">{failedAttempts.map((item) => <div key={item.event_id || item.id} className="border-l-2 border-rose-300 pl-3"><p className="break-all text-[10px] font-semibold text-slate-800">{item.email || 'Unknown account'}</p><p className="mt-0.5 text-[10px] text-slate-500">{item.ip_address || 'IP unavailable'} · {formatDate(item.created_at)}</p><p className="mt-0.5 text-[9px] text-rose-600">{(item.failure_reason || 'Failure reason not recorded').replaceAll('_', ' ')}</p></div>)}</div> : <div className="mt-4 rounded-[6px] bg-emerald-50 px-3 py-4 text-center"><p className="text-[11px] font-semibold text-emerald-700">No failed attempts in loaded records</p><p className="mt-1 text-[10px] text-emerald-600">This is not a guarantee of zero historical failures.</p></div>}
          </section>
          <section className="rounded-[7px] border border-header-muted bg-white p-4">
            <h3 className="text-[12px] font-semibold text-slate-900">Administrator review tips</h3>
            <ul className="mt-3 space-y-2.5 text-[10px] leading-4 text-slate-600">
              <li className="flex gap-2"><span className="font-bold text-amber-600">01</span><span>Review repeated failures for the same account or source IP.</span></li>
              <li className="flex gap-2"><span className="font-bold text-amber-600">02</span><span>Compare device and browser details when an account reports unexpected access.</span></li>
              <li className="flex gap-2"><span className="font-bold text-amber-600">03</span><span>Validate IP changes with the user before treating them as suspicious; mobile networks and VPNs can change public IPs.</span></li>
            </ul>
          </section>
        </aside>
      </div>
    </section>
  );
}
