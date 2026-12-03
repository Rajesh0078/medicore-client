import { apiFetch } from '@/lib/api/apiFetch';
import { apiRoutes } from '@/lib/api/apiRoutes';
import React from 'react'

const page = async () => {
  const response = await apiFetch(apiRoutes['get-organizations'], { method: 'GET' });
  return (
    <div>page</div>
  )
}

export default page