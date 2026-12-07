'use client';

import React, { useMemo, useState } from 'react';

const formatDate = (value) => {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
};

const getDevice = (agent = '') => {
  if (/ipad|tablet/i.test(agent)) return 'Tablet';
  if (/mobile|iphone|android/i.test(agent)) return 'Mobile';
  if (agent) return 'Desktop';
  return 'Unknown device';
};

const getBrowser = (agent = '') => {
  if (/edg\//i.test(agent)) return 'Edge';
  if (/chrome\//i.test(agent) && !/edg\//i.test(agent)) return 'Chrome';
  if (/firefox\//i.test(agent)) return 'Firefox';
  if (/safari\//i.test(agent) && !/chrome\//i.test(agent)) return 'Safari';
  return 'Browser unavailable';
};

export default function LoginActivityOverview({ initialItems = [], pagination, error }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => initialItems.filter((item) => {
    const matchesStatus = status === 'ALL' || item.status === status;
    const value = search.trim().toLowerCase();
    const matchesSearch = !value || [
      item.email,
      item.ip_address,
      item.role,
      item.user_agent,
      item.failure_reason,
    ].some((field) => String(field || '').toLowerCase().includes(value));
    return matchesStatus && matchesSearch;
  }), [initialItems, search, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleItems = filtered.slice((page - 1) * pageSize, page * pageSize);
  const successful = initialItems.filter((item) => item.status === 'SUCCESS').length;
  const failed = initialItems.filter((item) => item.status === 'FAILED').length;

  const stats = [
    { label: 'Total attempts', value: pagination?.total ?? initialItems.length, note: 'Recorded sign-in events' },
    { label: 'Successful', value: successful, note: 'In the latest fetched records' },
    { label: 'Failed', value: failed, note: 'In the latest fetched records' },
  ];

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-1">
        <p className="text-[13px] text-slate-600">Review authentication attempts across the platform, including the source IP and device details.</p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700 rounded-[6px]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border border-header-muted bg-white p-4 rounded-[6px]">
            <p className="text-[12px] font-medium text-slate-600">{stat.label}</p>
            <p className="mt-2 text-[25px] font-semibold leading-none text-slate-900">{stat.value}</p>
            <p className="mt-2 text-[11px] text-slate-500">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="border border-header-muted bg-white rounded-[6px]">
        <div className="flex flex-col gap-3 border-b border-header-muted p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[14px] font-semibold text-slate-800">Authentication history</h2>
            <p className="mt-1 text-[11px] text-slate-500">
              {pagination?.total ?? initialItems.length} recorded login attempts
            </p>
          </div>
          <div className="flex items-center flex-col gap-2 sm:flex-row">
            <input
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search email, IP, device..."
              aria-label="Search login activity"
              className="h-8! min-w-0 rounded-[6px] border border-header-muted px-3 text-[12px] text-slate-700 outline-none focus:border-primary-light sm:w-62.5"
            />
            <select
              value={status}
              onChange={(event) => { setStatus(event.target.value); setPage(1); }}
              aria-label="Filter by login status"
              className="h-8! rounded-[6px] border border-header-muted bg-white px-3 text-[12px] text-slate-700 outline-none focus:border-primary-light"
            >
              <option value="ALL">All statuses</option>
              <option value="SUCCESS">Successful</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-230 border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                <th className="px-4 py-3">Account</th>
                <th className="px-4 py-3">Device / Browser</th>
                <th className="px-4 py-3">IP address</th>
                <th className="px-4 py-3">Date & time</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleItems.map((item) => (
                <tr key={item.event_id || item.id} className="text-[12px] text-slate-700 hover:bg-slate-50/70">
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-slate-800">{item.email || 'Unknown account'}</p>
                    <p className="mt-1 text-[10px] text-slate-500">{item.role || 'Role unavailable'}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-slate-800">{getDevice(item.user_agent)}</p>
                    <p className="mt-1 text-[10px] text-slate-500">{getBrowser(item.user_agent)}</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[11px]">{item.ip_address || 'Unavailable'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{formatDate(item.created_at)}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex rounded-[4px] px-2 py-1 text-[10px] font-semibold ${item.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                      {item.status === 'SUCCESS' ? 'Successful' : 'Failed'}
                    </span>
                    {item.failure_reason && <p className="mt-1 text-[10px] text-slate-500">{item.failure_reason.replaceAll('_', ' ')}</p>}
                  </td>
                </tr>
              ))}
              {visibleItems.length === 0 && (
                <tr><td colSpan="5" className="px-4 py-12 text-center text-[12px] text-slate-500">No login activity matches your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-header-muted px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-500">Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} loaded records</p>
          <div className="flex items-center gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
            <span className="text-[11px] tabular-nums text-slate-600">Page {page} of {pageCount}</span>
            <button type="button" disabled={page >= pageCount} onClick={() => setPage((value) => value + 1)} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </section>
  );
}
