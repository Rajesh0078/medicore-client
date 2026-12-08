'use client';
import { useAdminNavigation } from '@/lib/hooks/useAdminNavigation';
import { Bell, CorporateIcon, Logout01Icon, Search, SecurityCheckIcon, Settings01Icon, SparklesIcon, UserCircleIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import AdminSidebar from './AdminSidebar';
import { logoutAction } from '@/lib/actions/admin/logoutAction';

const LINKS = [
  { name: 'Overview', path: '/admin/overview' },
  { name: 'Organizations', path: '/admin/organizations' },
  { name: 'Facilities', path: '/admin/facilities' },
  { name: 'Users', path: '/admin/users' },
  { name: 'Roles & Permissions', path: '/admin/roles-permissions' },
  { name: 'Subscription Plans', path: '/admin/plans' },
  { name: 'Settings', path: '/admin/settings' },
  { name: 'Audit Logs', path: '/admin/audit-logs' }
];

const AdminHeader = ({ organizationWorkspace = false }) => {
  const { actions, description, subLinks, title } = useAdminNavigation();
  const router = useRouter();
  const currentPath = usePathname();
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [profileMenuPosition, setProfileMenuPosition] = useState({ top: 0, right: 12 });
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!isProfileMenuOpen) return undefined;
    const closeOnPointer = (event) => {
      if (!profileMenuRef.current?.contains(event.target) && !profileButtonRef.current?.contains(event.target)) setIsProfileMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsProfileMenuOpen(false);
    };
    const updatePosition = () => {
      const rect = profileButtonRef.current?.getBoundingClientRect();
      if (rect) setProfileMenuPosition({ top: rect.bottom + 10, right: Math.max(12, window.innerWidth - rect.right) });
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    document.addEventListener('pointerdown', closeOnPointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('resize', updatePosition);
      document.removeEventListener('pointerdown', closeOnPointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isProfileMenuOpen]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    setLogoutError('');
    try {
      const result = await logoutAction();
      if (!result?.success) throw new Error(result?.message || 'Unable to sign out.');
      setIsProfileMenuOpen(false);
      router.replace('/admin/login');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
      setLogoutError(error instanceof Error ? error.message : 'Unable to sign out.');
      setIsLoggingOut(false);
    }
  };

  const handleHeaderAction = async (action) => {
    switch (action) {
      case 'create': router.push('/admin/organizations/create'); break;
      case 'export': await handleExport(); break;
      case 'refresh': window.location.reload(); break;
      case 'filter': console.log('Open filter panel'); break;
      case 'review': console.log('Open request review'); break;
      case 'assign-plan': console.log('Open assign subscription plan'); break;
      case 'manage-limits': console.log('Open usage limits management'); break;
      case 'invite': router.push('/admin/users/invitations/create'); break;
      case 'create-role': router.push('/admin/roles-permissions/create'); break;
      case 'create-permission': router.push('/admin/roles-permissions/permissions/create'); break;
      case 'create-policy': router.push('/admin/roles-permissions/access-policies/create'); break;
      case 'assign-role': console.log('Open role assignment'); break;
      case 'save': console.log('Save settings'); break;
      case 'configure': console.log('Open configuration'); break;
      case 'add-language': console.log('Open add language dialog'); break;
      case 'mark-read': console.log('Mark all notifications as read'); break;
      default: console.warn(`No handler defined for action: ${action.key}`);
    }
  };

  const handleExport = async () => {
    try { setIsExporting(true); console.log('Export data'); }
    catch (error) { console.error('Export failed:', error); }
    finally { setIsExporting(false); }
  };

  return (
    <div className={`${organizationWorkspace ? 'h-16 gap-0 py-4' : 'h-54 gap-7 pt-4 pb-6'} w-full bg-primary-gradient header-fixed flex flex-col text-white px-4`}>
      <div className="flex justify-between items-center h-8.75">
        <div className="flex items-center h-full gap-1">
          <AdminSidebar />
          <div className="relative h-8 w-8"><div className="h-8 w-8 bg-white rounded-full absolute" /><div className="h-7 w-7 bg-transparent border-5 border-primary rounded-full absolute left-1.5 top-0.5" /></div>
          <div className="text-[15px] font-bold">MediCore</div>
          <div className="border border-header-border h-9 ml-4 hidden xl:flex items-center gap-1 bg-header-glass px-1 rounded-full text-[12px] font-medium text-header-text">
            {LINKS.map(link => {
              const isActive = organizationWorkspace ? (link.path === '/admin/organizations' && currentPath.startsWith('/organizations/')) : currentPath.includes(link.path);
              return <Link key={link.path} href={link.path} className={`${isActive ? 'bg-white/90 text-primary' : 'hover:bg-header-glass'} rounded-full cursor-pointer px-3 py-1`}>{link.name}</Link>;
            })}
          </div>
        </div>
        <div className="flex gap-1 xl:gap-2 items-center">
          <button type="button" aria-label="Search"><HugeiconsIcon icon={Search} className="h-8 w-8 x:bg-header-glass xl:border border-header-border p-1 xl:p-2 rounded-full" /></button>
          <button type="button" aria-label="Notifications"><HugeiconsIcon icon={Bell} className="h-8 w-8 x:bg-header-glass xl:border border-header-border p-1 xl:p-2 rounded-full" /></button>
          <button type="button" className="h-8 w-8 ml-2 xl:ml-0 sm:w-auto sm:px-4 text-primary text-xs font-medium flex gap-1 justify-center items-center bg-white rounded-full"><HugeiconsIcon icon={SparklesIcon} size={17} /><span className="mt-0.5 hidden sm:inline">Ask MedMind</span></button>
          <div className="relative ml-1">
            <button ref={profileButtonRef} type="button" aria-label="Open profile menu" aria-haspopup="menu" aria-expanded={isProfileMenuOpen} onClick={() => setIsProfileMenuOpen((open) => !open)} className="flex h-9 items-center gap-2 rounded-full border border-header-border bg-header-glass px-1.5 pr-2.5 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[10px] font-bold text-primary">AD</span>
              <span className="hidden text-left sm:block"><span className="block text-[11px] font-semibold leading-4">My account</span><span className="block text-[9px] text-blue-100">Administrator</span></span>
              <span aria-hidden="true" className="text-[10px]">▾</span>
            </button>
            {isProfileMenuOpen && typeof document !== 'undefined' && createPortal(
              <div ref={profileMenuRef} role="menu" aria-label="Profile actions" style={{ position: 'fixed', top: profileMenuPosition.top, right: profileMenuPosition.right }} className="z-[1100] w-64 overflow-hidden rounded-[8px] border border-slate-200 bg-white text-slate-800">
                <div className="border-b border-slate-100 px-4 py-3"><p className="text-xs font-semibold text-slate-900">Account menu</p><p className="mt-1 text-[10px] text-slate-500">Manage your administrator account</p></div>
                <div className="p-1.5">
                  <Link role="menuitem" href="/admin/profile" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-xs font-medium hover:bg-slate-50"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-600"><HugeiconsIcon icon={UserCircleIcon} size={18} /></span><span><span className="block">View profile</span><span className="mt-0.5 block text-[10px] font-normal text-slate-500">Personal information and account</span></span></Link>
                  <Link role="menuitem" href="/admin/settings" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-xs font-medium hover:bg-slate-50"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-600"><HugeiconsIcon icon={Settings01Icon} size={18} /></span><span><span className="block">Preferences</span><span className="mt-0.5 block text-[10px] font-normal text-slate-500">Workspace settings</span></span></Link>
                  <Link role="menuitem" href="/admin/audit-logs" onClick={() => setIsProfileMenuOpen(false)} className="flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-xs font-medium hover:bg-slate-50"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-600"><HugeiconsIcon icon={SecurityCheckIcon} size={18} /></span><span><span className="block">Security activity</span><span className="mt-0.5 block text-[10px] font-normal text-slate-500">Review platform audit events</span></span></Link>
                </div>
                <div className="border-t border-slate-100 p-1.5">
                  {logoutError && <p role="alert" className="px-3 py-2 text-[10px] text-red-600">{logoutError}</p>}
                  <button role="menuitem" type="button" onClick={handleLogout} disabled={isLoggingOut} className="flex min-h-10 w-full items-center gap-3 rounded-[6px] px-3 text-left text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-wait disabled:opacity-60"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-red-50 text-red-600"><HugeiconsIcon icon={Logout01Icon} size={18} /></span>{isLoggingOut ? 'Signing out…' : 'Logout'}</button>
                </div>
              </div>,
              document.body,
            )}
          </div>
        </div>
      </div>
      {!organizationWorkspace && <div className="xl:flex gap-2 hidden"><div className="h-11.5 w-11.5 bg-slate-400/30 border border-slate-400 rounded-xl text-slate-100 flex"><HugeiconsIcon icon={CorporateIcon} className="m-auto" /></div><div><h1>{title}</h1><h3>{description}</h3></div></div>}
      {!organizationWorkspace && <div className="hidden xl:flex justify-between items-end"><div className="flex gap-5">{subLinks.filter(sub => sub.isSubLink).map(sub => { const isActive = currentPath === sub.path; return <Link href={sub.path} key={sub.path} className={`text-[14px] pb-1 border-b-2 ${isActive ? 'border-b-white text-white stroke-1 stroke-white!' : 'border-transparent text-slate-200'}`}>{sub.name}</Link>; })}</div><div className="flex gap-2">{actions.map(action => <button key={action.key} type="button" onClick={() => handleHeaderAction(action.key)} className={`transition-colors px-4 py-1 text-[13px]! border rounded ${action.type === 'primary' ? 'bg-white text-primary border-transparent' : 'bg-header-glass border-header-border'}`}>{action.icon && <HugeiconsIcon icon={action.icon} className="inline font-bold mr-1 mb-0.5" size={15} />}{action.label}</button>)}</div></div>}
    </div>
  );
};

export default AdminHeader;
