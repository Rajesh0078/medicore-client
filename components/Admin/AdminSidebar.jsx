import { Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const AdminSidebar = () => {
  return (
    <div className='xl:hidden mr-2'>
      <button className='flex'>
        <HugeiconsIcon icon={Menu01Icon} className='m-auto' size={28} />
      </button>
    </div>
  )
}

export default AdminSidebar