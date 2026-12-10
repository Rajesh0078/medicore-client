import { headers } from 'next/headers'
import React from 'react'
import Sidebar from './Tenants/Sidebar';
import Header from './Tenants/Header';

const TenantResolver = async ({ children }) => {
  const headersList = await headers()
  const host = headersList.get("host");
  const hostname = host?.split(":")[0];

  const subdomain = hostname?.split(".")[0];
  return (
    <div className='p-3 pb-0'>
      <Header />
      <div className='flex gap-3'>
        <Sidebar />
        <div className='bg-slate-200/40 w-full rounded-[6px]'>
          TenantResolver : {subdomain}
          {children}
        </div>
      </div>
    </div>
  )
}

export default TenantResolver