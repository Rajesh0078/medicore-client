'use client';

import { Menu01Icon, Cancel01Icon, ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { HEADER_LINKS } from '@/lib/constants/adminNavigation';
import { logoutAction } from '@/lib/actions/admin/logoutAction';

const NAV_ITEMS = [
  { name: 'Overview', path: '/admin/overview', mark: 'OV' },
  { name: 'Organizations', path: '/admin/organizations', mark: 'OR' },
  { name: 'Facilities', path: '/admin/facilities', mark: 'FA' },
  { name: 'Users', path: '/admin/users', mark: 'US' },
  { name: 'Roles & Permissions', path: '/admin/roles-permissions', mark: 'RP' },
  { name: 'Subscription Plans', path: '/admin/plans', mark: 'PL' },
  { name: 'Settings', path: '/admin/settings', mark: 'ST' },
  { name: 'Audit Logs', path: '/admin/audit-logs', mark: 'AL' },
];

const AdminSidebar = () => {
  const pathname = usePathname();
  const activeSection = Object.keys(HEADER_LINKS).find(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  ) || '/admin/overview';
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState(activeSection);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  useEffect(() => {
    setExpandedSection(activeSection);
  }, [activeSection]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && !isLoggingOut) setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, isLoggingOut]);

  const closeMenu = () => setIsOpen(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    setLogoutError('');

    try {
      const result = await logoutAction();
      if (!result?.success) {
        throw new Error(result?.message || 'Unable to sign out. Please try again.');
      }
      // Use a new document request so the admin proxy sees the expired cookie.
      window.location.assign('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
      setLogoutError(error instanceof Error ? error.message : 'Unable to sign out. Please try again.');
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="xl:hidden mr-2">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open admin navigation"
        aria-expanded={isOpen}
        aria-controls="admin-mobile-navigation"
        className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-header-border bg-header-glass text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <HugeiconsIcon icon={Menu01Icon} size={21} />
      </button>

      {isOpen && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[9999] flex">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={closeMenu}
            disabled={isLoggingOut}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] disabled:cursor-wait"
          />

          <aside
            id="admin-mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="MediCore admin navigation"
            className="relative z-10 flex h-full w-[min(88vw,340px)] flex-col border-r border-slate-200 bg-white text-slate-800 shadow-xl animate-in slide-in-from-left duration-200"
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
              <Link href="/admin/overview" onClick={closeMenu} className="flex items-center gap-3">
                <span aria-hidden="true" className="relative inline-block h-9 w-9 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-primary" />
                  <span className="absolute left-[7px] top-[2px] h-[31px] w-[31px] rounded-full border-[5px] border-white bg-transparent" />
                </span>
                <span>
                  <span className="block text-[16px] font-bold leading-5 tracking-tight text-slate-900">MediCore</span>
                  <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">Platform console</span>
                </span>
              </Link>

              <button
                type="button"
                onClick={closeMenu}
                disabled={isLoggingOut}
                aria-label="Close admin navigation"
                className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:opacity-50"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={19} />
              </button>
            </div>

            <div className="px-5 pb-2 pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
              <p className="mt-1 text-[12px] text-slate-500">Manage your healthcare platform</p>
            </div>

            <nav aria-label="Admin navigation" className="min-h-0 flex-1 overflow-y-auto px-3 pb-5 pt-2">
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.path;
                  const isExpanded = expandedSection === item.path;
                  const subLinks = (HEADER_LINKS[item.path] || []).filter((link) => link.isSubLink);

                  return (
                    <section key={item.path}>
                      <div className={`flex items-center gap-1 rounded-[7px] p-1 transition-colors ${isActive ? 'bg-[#f0f4ff]' : 'hover:bg-slate-50'}`}>
                        <button
                          type="button"
                          onClick={() => setExpandedSection(isExpanded ? '' : item.path)}
                          aria-expanded={isExpanded}
                          className={`flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-[6px] px-2.5 text-left text-[13px] transition-colors ${isActive ? 'font-semibold text-primary' : 'font-medium text-slate-700 hover:text-slate-950'}`}
                        >
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] text-[9px] font-bold tracking-wide ${isActive ? 'bg-white text-primary' : 'bg-slate-100 text-slate-500'}`}>{item.mark}</span>
                          <span className="min-w-0 flex-1 truncate">{item.name}</span>
                          {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                        </button>

                        {subLinks.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setExpandedSection(isExpanded ? '' : item.path)}
                            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.name} links`}
                            aria-expanded={isExpanded}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] text-slate-400 transition hover:bg-white hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                          >
                            <HugeiconsIcon icon={ArrowDown01Icon} size={16} className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>

                      {isExpanded && subLinks.length > 0 && (
                        <div className="mb-2 ml-[25px] mt-1 space-y-0.5 border-l border-slate-200 py-1 pl-4">
                          {subLinks.map((subLink) => {
                            const isSubActive = pathname === subLink.path;
                            return (
                              <Link
                                key={subLink.path}
                                href={subLink.path}
                                onClick={closeMenu}
                                aria-current={isSubActive ? 'page' : undefined}
                                className={`block rounded-[6px] px-3 py-2.5 text-[12px] transition-colors ${isSubActive ? 'bg-[#eef3ff] font-semibold text-primary' : 'font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                              >
                                {subLink.name}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            </nav>

            <div className="shrink-0 border-t border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2.5 rounded-[7px] bg-slate-50 px-3 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8efff] text-[10px] font-bold text-primary">MC</span>
                <span>
                  <span className="block text-[11px] font-semibold text-slate-700">MediCore Admin</span>
                  <span className="mt-0.5 block text-[10px] text-slate-400">Platform administration</span>
                </span>
              </div>
              {logoutError && <p role="alert" className="mt-2 text-[11px] text-red-600">{logoutError}</p>}
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="mt-3 flex min-h-10 w-full items-center gap-3 rounded-[6px] px-3 text-left text-[13px] font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-wait disabled:opacity-60"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-slate-100 text-[11px] font-semibold">{isLoggingOut ? '…' : '↪'}</span>
                {isLoggingOut ? 'Signing out…' : 'Logout'}
              </button>
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </div>
  );
};

export default AdminSidebar;
