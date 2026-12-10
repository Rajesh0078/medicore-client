import React from 'react'

const Header = () => {
  return (
    <div className='h-9 flex items-center gap-3'>
      <div className='min-w-70'>
        <div>Sunrise Hospitals</div>
      </div>
      <div className='flex justify-between w-full h-full'>
        <div className='bg-white border border-header-muted min-w-60 rounded-[6px] flex items-center px-2'>Facilites</div>
        <div>actions</div>
      </div>
    </div>
  )
}

export default Header