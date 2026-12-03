'use client';
import { useAdminNavigation } from '@/lib/hooks/useAdminNavigation';
import React from 'react'

const AdminPageWrapper = ({ children }) => {
  const { activeSubLink } = useAdminNavigation();
  return (
    <div
      className={`h-auto rounded-md bg-slate-100 p-5 z-100 min-h-40 absolute w-full transition-transform duration-300 ${activeSubLink.isSubLink ? 'translate-y-49' : 'translate-y-37'} `}
    >
      {children}
    </div>
  )
}

export default AdminPageWrapper