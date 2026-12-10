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
    <div>
      <Sidebar />
      <div>
        <Header />
        TenantResolver : {subdomain}
        {children}
      </div>
    </div>
  )
}

export default TenantResolver