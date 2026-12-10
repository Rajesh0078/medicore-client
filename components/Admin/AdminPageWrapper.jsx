'use client';
import { useAdminNavigation } from '@/lib/hooks/useAdminNavigation';
import React from 'react'

const AdminPageWrapper = ({ children }) => {
  const { activeSubLink, pathname } = useAdminNavigation();
  const is403 = pathname.includes('/admin/403')
  return (
    <div
      className={`h-auto rounded-md bg-slate-100 p-3 xl:p-5 z-100 min-h-120 absolute w-full transition-transform duration-300 ${is403 ? 'translate-y-17 xl:translate-y-17' : activeSubLink?.isSubLink ? 'translate-y-17 xl:translate-y-49' : 'translate-y-17 xl:translate-y-37'} `}
    >
      {children}
    </div>
  )
}

export default AdminPageWrapper