"use client";

import React, { useMemo, useState } from "react";
import { Search, FilterIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const getValue = (row, key) => key.split(".").reduce((value, part) => value?.[part], row);

export default function DataTable({
  rows = [],
  columns = [],
  searchKeys = [],
  searchPlaceholder = "Search records...",
  filters = [],
  emptyMessage = "No records found.",
  rowKey = "id",
  itemLabel = "records",
}) {
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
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
  const activeFilterCount = filters.filter(({ key }) => filterValues[key] && filterValues[key] !== "all").length;

  const updateFilter = (key, value) => {
    setFilterValues((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilterValues({});
    setPage(1);
  };

  return (
    <section className="overflow-hidden rounded-[6px] border border-header-muted bg-white">
      <div className="flex flex-col gap-2.5 border-b border-header-muted p-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <div className="relative min-w-0 flex-1 lg:max-w-sm">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true"><HugeiconsIcon icon={Search} size={19} strokeWidth={1.8} /></div>
            <input
              aria-label="Search table"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setPage(1); }}
              placeholder={searchPlaceholder}
              className="!m-0 h-9! w-full! rounded-[6px]! border-header-muted! bg-white! !pl-10 !text-xs !text-slate-800 placeholder:!text-slate-500 focus:!border-primary-light/70 focus:!ring-1 focus:!ring-primary-light/20"
            />
          </div>

          <div className="relative shrink-0 lg:hidden">
            <button
              type="button"
              aria-label="Open filters"
              aria-expanded={filtersOpen}
              aria-controls="table-filter-popover"
              onClick={() => setFiltersOpen((open) => !open)}
              className="relative flex h-9 w-10 items-center justify-center rounded-[6px] border border-header-muted bg-white text-slate-700 transition hover:border-primary-light hover:bg-primary-light/10"
            >
              <HugeiconsIcon icon={FilterIcon} size={21} strokeWidth={1.8} />
              {activeFilterCount > 0 && <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-primary-light px-1 text-[9px] font-semibold text-white">{activeFilterCount}</span>}
            </button>
            {filtersOpen && (
              <>
                <button type="button" aria-label="Close filters" className="fixed inset-0 z-30 cursor-default" onClick={() => setFiltersOpen(false)} />
                <div id="table-filter-popover" role="dialog" aria-label="Filter organizations" className="absolute right-0 top-11 z-40 w-[min( min( calc(100vw - 2rem), 320px), 320px)] rounded-[6px] border border-header-muted bg-white p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">Filters</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">Refine the records shown below</p>
                    </div>
                    <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="flex h-7 w-7 items-center justify-center rounded-[6px] text-slate-500 hover:bg-slate-100">
                      <HugeiconsIcon icon={Cancel01Icon} size={18} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {filters.map(({ key, label, options }) => (
                      <label key={key} className="block">
                        <span className="mb-1 block text-[11px] font-semibold text-slate-700">{label}</span>
                        <select
                          aria-label={label}
                          value={filterValues[key] || "all"}
                          onChange={(event) => updateFilter(key, event.target.value)}
                          className="h-9 w-full rounded-[6px] border border-header-muted bg-white px-2.5 text-xs text-slate-800 outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/20"
                        >
                          <option value="all">All {label.toLowerCase()}</option>
                          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select>
                      </label>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-header-muted pt-3">
                    <button type="button" onClick={clearFilters} className="text-[11px] font-semibold text-slate-600 hover:text-slate-900">Clear all</button>
                    <button type="button" onClick={() => setFiltersOpen(false)} className="h-8 rounded-[6px] border border-primary-light/30 bg-primary-light/10 px-3 text-[11px] font-semibold text-primary-light hover:bg-primary-light/15">Show {filteredRows.length} results</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="hidden flex-wrap items-center gap-1.5 lg:flex">
          {filters.map(({ key, label, options }) => (
            <label key={key} className="flex h-8 items-center gap-1.5 rounded-[6px] border border-header-muted bg-white px-2.5 text-[11px] text-slate-700">
              <span className="font-semibold">{label}</span>
              <select
                aria-label={label}
                value={filterValues[key] || "all"}
                onChange={(event) => updateFilter(key, event.target.value)}
                className="max-w-28 border-0 bg-transparent p-0 text-[11px] font-medium text-slate-800 outline-none focus:ring-0"
              >
                <option value="all">All</option>
                {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          ))}
        </div>
        <span className="hidden whitespace-nowrap text-[11px] font-semibold text-slate-700 sm:block lg:ml-auto">{filteredRows.length} results</span>
      </div>

      <div className="hidden w-full overflow-x-auto md:block">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" className="whitespace-nowrap border-b border-header-muted px-3 py-2 text-[10px] font-bold uppercase tracking-[0.07em] text-slate-800">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleRows.map((row, index) => (
              <tr key={getValue(row, rowKey) ?? row.organization_id ?? index} className="h-12 transition-colors hover:bg-slate-50/80">
                {columns.map((column) => (
                  <td key={column.key} className="px-3 py-2 align-middle text-xs text-slate-700">
                    {column.render ? column.render(row) : getValue(row, column.key) ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
            {visibleRows.length === 0 && (
              <tr><td colSpan={columns.length} className="px-5 py-10 text-center text-xs font-medium text-slate-600">{emptyMessage}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 p-2.5 md:hidden">
        {visibleRows.map((row, index) => (
          <article key={getValue(row, rowKey) ?? row.organization_id ?? index} className="rounded-[6px] border border-header-muted bg-white p-3">
            <div className="grid grid-cols-1 gap-3">
              {columns.map((column) => (
                <div key={column.key} className="min-w-0">
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.07em] text-slate-500">{column.header}</p>
                  <div className="min-w-0 text-xs text-slate-700">{column.render ? column.render(row) : getValue(row, column.key) ?? "—"}</div>
                </div>
              ))}
            </div>
          </article>
        ))}
        {visibleRows.length === 0 && <p className="px-3 py-10 text-center text-xs font-medium text-slate-600">{emptyMessage}</p>}
      </div>

      <div className="flex flex-col gap-2 border-t border-header-muted px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-slate-600">
          Showing <span className="font-semibold text-slate-800">{filteredRows.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredRows.length)}</span> of <span className="font-semibold text-slate-800">{filteredRows.length}</span> {itemLabel}
        </p>
        <div className="flex items-center justify-between gap-1 sm:justify-start">
          <button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 transition hover:border-primary-light hover:bg-primary-light/10 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
          <span className="px-2 text-[11px] font-semibold text-slate-700">{page} / {pageCount}</span>
          <button type="button" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} className="h-8 rounded-[6px] border border-header-muted px-3 text-[11px] font-medium text-slate-700 transition hover:border-primary-light hover:bg-primary-light/10 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
        </div>
      </div>
    </section>
  );
}
