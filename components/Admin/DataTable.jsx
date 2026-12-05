"use client";

import React, { useMemo, useState } from "react";

const getValue = (row, key) => key.split(".").reduce((value, part) => value?.[part], row);

export default function DataTable({
  rows = [],
  columns = [],
  searchKeys = [],
  searchPlaceholder = "Search records...",
  filters = [],
  emptyMessage = "No records found.",
  rowKey = "id",
}) {
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesQuery =
        !normalizedQuery ||
        searchKeys.some((key) =>
          String(getValue(row, key) ?? "").toLowerCase().includes(normalizedQuery),
        );
      const matchesFilters = filters.every(({ key }) => {
        const selected = filterValues[key];
        return !selected || selected === "all" || String(getValue(row, key) ?? "").toLowerCase() === selected.toLowerCase();
      });
      return matchesQuery && matchesFilters;
    });
  }, [rows, query, filterValues, filters, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  const updateFilter = (key, value) => {
    setFilterValues((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  return (
    <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
      <div className="flex flex-col gap-3 border-b border-header-muted p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative min-w-0 flex-1 lg:max-w-sm">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">⌕</span>
          <input
            aria-label="Search table"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            className="!m-0 !h-9 !w-full !rounded-[6px] !border-header-muted !bg-slate-50 !pl-9 !text-xs focus:!border-primary-light/60 focus:!bg-white"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map(({ key, label, options }) => (
            <label key={key} className="flex h-9 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-xs text-slate-700">
              <span className="font-medium">{label}</span>
              <select
                aria-label={label}
                value={filterValues[key] || "all"}
                onChange={(event) => updateFilter(key, event.target.value)}
                className="max-w-36 border-0 bg-transparent p-0 text-xs font-semibold text-slate-700 outline-none"
              >
                <option value="all">All</option>
                {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          ))}
          <span className="hidden h-8 w-px bg-header-muted sm:block" />
          <span className="text-xs font-medium text-slate-700">{filteredRows.length} results</span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-700">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleRows.map((row, index) => (
              <tr key={getValue(row, rowKey) ?? row.organization_id ?? index} className="h-[60px] transition-colors hover:bg-slate-50/80">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 align-middle text-xs text-slate-700">
                    {column.render ? column.render(row) : getValue(row, column.key) ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
            {visibleRows.length === 0 && (
              <tr><td colSpan={columns.length} className="px-5 py-14 text-center text-sm text-slate-600">{emptyMessage}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-header-muted px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-600">
          Showing <span className="font-semibold text-slate-700">{filteredRows.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredRows.length)}</span> of <span className="font-semibold text-slate-700">{filteredRows.length}</span> organizations
        </p>
        <div className="flex items-center gap-1">
          <button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-xs font-medium text-slate-700 transition hover:border-primary-light hover:bg-primary-light/10 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
          <span className="px-2 text-xs font-medium text-slate-700">{page} / {pageCount}</span>
          <button type="button" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-xs font-medium text-slate-700 transition hover:border-primary-light hover:bg-primary-light/10 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
        </div>
      </div>
    </section>
  );
}
