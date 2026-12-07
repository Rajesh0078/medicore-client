'use client';
import { useAdminNavigation } from '@/lib/hooks/useAdminNavigation';
import { Bell, CorporateIcon, Search, SparklesIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useTransition } from 'react';
import { logoutAction } from '@/lib/actions/admin/logoutAction';
import AdminSidebar from './AdminSidebar';

const LINKS = [
  { name: 'Overview', path: '/admin/overview' },
  { name: 'Organizations', path: '/admin/organizations' },
  { name: 'Facilities', path: '/admin/facilities' },
  { name: 'Users', path: '/admin/users' },
  { name: 'Roles & Permissions', path: '/admin/roles-permissions' },
  { name: 'Subscription Plans', path: '/admin/plans' },
  { name: 'Settings', path: '/admin/settings' },
  { name: 'Audit Logs', path: '/admin/audit-logs' }
]

const AdminHeader = ({ organizationWorkspace = false }) => {
  const { pathname, actions, description, subLinks, title } = useAdminNavigation();
  const router = useRouter();

  const [isExporting, setIsExporting] = useState(false);
  const [isLoggingOut, startLogout] = useTransition();

  const handleLogout = () => {
    startLogout(async () => {
      await logoutAction();
      router.replace('/admin/login');
      router.refresh();
    });
  };

  const handleHeaderAction = async (action) => {
    switch (action) {
      case "create":
        router.push("/admin/organizations/create");
        break;

      case "export":
        await handleExport();
        break;

      case "refresh":
        window.location.reload();
        break;

      case "filter":
        console.log("Open filter panel");
        break;

      case "review":
        console.log("Open request review");
        break;

      case "assign-plan":
        console.log("Open assign subscription plan");
        break;

      case "manage-limits":
        console.log("Open usage limits management");
        break;

      // Users
      case "invite":
        router.push("/admin/users/invitations/create");
        break;

      // Roles and permissions
      case "create-role":
        router.push("/admin/roles-permissions/create");
        break;

      case "create-permission":
        router.push("/admin/roles-permissions/permissions/create");
        break;

      case "create-policy":
        router.push("/admin/roles-permissions/access-policies/create");
        break;

      case "assign-role":
        console.log("Open role assignment");
        break;

      // Settings
      case "save":
        console.log("Save settings");
        break;

      case "configure":
        console.log("Open configuration");
        break;

      case "add-language":
        console.log("Open add language dialog");
        break;

      case "mark-read":
        console.log("Mark all notifications as read");
        break;

      default:
        console.warn(`No handler defined for action: ${action.key}`);
    }
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);

      console.log("Export data");

    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };
  return (
    <div className={`${organizationWorkspace ? 'h-16 gap-0 py-4' : 'h-54 gap-7 pt-4 pb-6'} w-full bg-primary-gradient header-fixed flex flex-col text-white px-4`}>
      <div className='flex justify-between items-center h-8.75'>
        <div className='flex items-center h-full gap-1'>
          <AdminSidebar />
          <div className='relative h-8 w-8'>
            <div className='h-8 w-8 bg-white rounded-full absolute'></div>
            <div className='h-7 w-7 bg-transparent border-5 border-primary rounded-full absolute left-1.5 top-0.5'></div>
          </div>
          <div className='text-[15px] font-bold'>
            MediCore
          </div>
          <div className='border border-header-border h-9 ml-4 hidden xl:flex items-center gap-1 bg-header-glass px-1 rounded-full text-[12px] font-medium text-header-text'>
            {
              LINKS.map(link => {
                const isActive = organizationWorkspace ? (link.path === '/admin/organizations' && pathname.startsWith('/organizations/')) : pathname.includes(link.path)
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`${isActive ? 'bg-white/90 text-primary' : 'hover:bg-header-glass'} rounded-full cursor-pointer px-3 py-1`}>
                    {link.name}
                  </Link>
                )
              })
            }
          </div>
        </div>
        <div className='flex gap-1 xl:gap-2 items-center'>
          <button>
            <HugeiconsIcon icon={Search} className='h-8 w-8 x:bg-header-glass xl:border border-header-border p-1 xl:p-2 rounded-full' />
          </button>
          <button>
            <HugeiconsIcon icon={Bell} className='h-8 w-8 x:bg-header-glass xl:border border-header-border p-1 xl:p-2 rounded-full' />
          </button>
          <button
            type='button'
            onClick={handleLogout}
            disabled={isLoggingOut}
            className='h-8 ml-1 px-3 text-white text-xs font-medium flex gap-1 justify-center items-center border border-header-border bg-header-glass rounded-[6px] disabled:opacity-60'
          >
            {isLoggingOut ? 'Signing out...' : 'Sign out'}
          </button>
          <button className='h-8 w-8 ml-2 xl:ml-0 sm:w-auto sm:px-4 text-primary text-xs font-medium flex gap-1 justify-center items-center bg-white rounded-full'>
            <HugeiconsIcon icon={SparklesIcon} size={17} className='' />
            <div className='mt-0.5 hidden sm:inline'>Ask MedMind</div>
          </button>
        </div>
      </div>
      {!organizationWorkspace && <div className='xl:flex gap-2 hidden'>
        <div className='h-11.5 w-11.5 bg-slate-400/30 border border-slate-400 rounded-xl text-slate-100 flex'>
          <HugeiconsIcon icon={CorporateIcon} className='m-auto' />
        </div>
        <div>
          <h1>{title}</h1>
          <h3>{description}</h3>
        </div>
      </div>}
      {!organizationWorkspace && <div className='hidden xl:flex justify-between items-end'>
        <div className='flex gap-5'>
          {
            subLinks.filter(sub => sub.isSubLink).map(sub => {
              const isActive = pathname === sub.path
              return (
                <Link
                  href={sub.path}
                  key={sub.path}
                  className={`text-[14px] pb-1 border-b-2 ${isActive ? 'border-b-white text-white stroke-1 stroke-white!' : 'border-transparent text-slate-200'}`}
                >
                  {sub.name}
                </Link>
              )
            })
          }
        </div>
        <div className='flex gap-2'>
          {actions.map((action) => (
            <button
              key={action.key}
              type="button"
              onClick={() => handleHeaderAction(action.key)}
              className={`transition-colors px-4 py-1 text-[13px]! border rounded ${action.type === "primary"
                ? "bg-white text-primary border-transparent"
                : "bg-header-glass border-header-border"
                }`}
            >
              {action.icon && <HugeiconsIcon icon={action.icon} className='inline font-bold mr-1 mb-0.5' size={15} />}
              {action.label}
            </button>
          ))}
        </div>
      </div>}
    </div>
  )
}

export default AdminHeader