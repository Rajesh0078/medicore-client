import AdminHeader from '@/components/Admin/AdminHeader'
import AdminPageWrapper from '@/components/Admin/AdminPageWrapper'
import React from 'react'

const Layout = ({ children }) => {
  return (
    <div className='bg-slate-100 relative'>
      <AdminHeader />
      <AdminPageWrapper>
        {/* {children} */}
      </AdminPageWrapper>
    </div>
  )
}

export default Layout