import AdminHeader from '@/components/Admin/AdminHeader'
import AdminPageWrapper from '@/components/Admin/AdminPageWrapper'
import React, { Suspense } from 'react'

const Layout = ({ children }) => {
  return (
    <Suspense fallback={<div>Loading.....</div>}>
      <div className='bg-slate-100 relative'>
        <AdminHeader />
        <AdminPageWrapper>
          {children}
        </AdminPageWrapper>
      </div>
    </Suspense>
  )
}

export default Layout