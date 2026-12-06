'use client';

import { Menu01Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { HEADER_LINKS } from '@/lib/constants/adminNavigation';

const NAV_ITEMS = [
  { name: 'Overview', path: '/admin/overview' },
  { name: 'Organizations', path: '/admin/organizations' },
  { name: 'Facilities', path: '/admin/facilities' },
  { name: 'Users', path: '/admin/users' },
  { name: 'Roles & Permissions', path: '/admin/roles-permissions' },
  { name: 'Subscription Plans', path: '/admin/plans' },
  { name: 'Settings', path: '/admin/settings' },
  { name: 'Audit Logs', path: '/admin/audit-logs' },
];

const AdminSidebar = () => {
  const pathname = usePathname();
  const activeSection = Object.keys(HEADER_LINKS).find(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  ) || '/admin/overview';
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState(activeSection);

  useEffect(() => {
    setExpandedSection(activeSection);
  }, [activeSection]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <div className="xl:hidden mr-2">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open admin navigation"
        aria-expanded={isOpen}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-header-border bg-header-glass text-white transition-colors hover:bg-white/15"
      >
        <HugeiconsIcon icon={Menu01Icon} size={22} />
      </button>

      {isOpen && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[9999] flex">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-[min(88vw,340px)] flex-col border-r border-slate-200 bg-white text-slate-800 shadow-2xl">
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-200 px-5">
              <Link href="/admin/overview" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="relative inline-block h-8 w-8 shrink-0">
                  <span className="absolute h-8 w-8 rounded-full bg-primary" />
                  <span className="absolute left-1.5 top-0.5 h-7 w-7 rounded-full border-5 border-white bg-transparent" />
                </span>
                <span className="text-[17px] font-bold tracking-tight text-slate-900">MediCore</span>
                <span className="ml-1 rounded bg-slate-100 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-slate-500">Admin</span>
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close admin navigation"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={20} />
              </button>
            </div>

            <div className="border-b border-slate-100 px-5 py-4">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Platform workspace</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">Navigation</p>
            </div>

            <nav aria-label="Admin navigation" className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.path;
                  const isExpanded = expandedSection === item.path;
                  const subLinks = (HEADER_LINKS[item.path] || []).filter((link) => link.isSubLink);

                  return (
                    <div key={item.path}>
                      <div className={`flex items-center rounded-lg transition-colors ${isActive ? 'bg-[#eef3ff]' : 'hover:bg-slate-50'}`}>
                        <Link
                          href={item.path}
                          onClick={() => setIsOpen(false)}
                          className={`min-w-0 flex-1 px-3 py-2.5 text-[13px] font-semibold ${isActive ? 'text-primary' : 'text-slate-700'}`}
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setExpandedSection(isExpanded ? '' : item.path)}
                          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.name} links`}
                          aria-expanded={isExpanded}
                          className={`mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-white ${isExpanded ? 'rotate-180' : ''}`}
                        >
                          <span className="text-lg leading-none">⌄</span>
                        </button>
                      </div>

                      {isExpanded && subLinks.length > 0 && (
                        <div className="ml-3 mt-1 space-y-0.5 border-l border-slate-200 pb-2 pl-3">
                          {subLinks.map((subLink) => {
                            const isSubActive = pathname === subLink.path;
                            return (
                              <Link
                                key={subLink.path}
                                href={subLink.path}
                                onClick={() => setIsOpen(false)}
                                className={`block rounded-md px-3 py-2 text-[12px] transition-colors ${isSubActive ? 'bg-[#eef3ff] font-semibold text-primary' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                              >
                                {subLink.name}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </nav>

            <div className="shrink-0 border-t border-slate-200 px-5 py-3">
              <p className="text-[10px] text-slate-400">MediCore Platform Administration</p>
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </div>
  );
};

export default AdminSidebar;
