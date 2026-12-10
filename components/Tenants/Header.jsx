import React from 'react'

const Header = () => {
  return (
    <div className='h-9 flex items-center gap-3 mb-3'>
      <div className='min-w-70'>
        <div>Sunrise Hospitals</div>
      </div>
      <div className='flex justify-between items-center w-full h-full'>
        <div className='bg-white border h-full border-header-muted min-w-60 rounded-[6px] flex items-center px-2'>Facilites</div>
        <div>actions</div>
      </div>
    </div>
  )
}

export default Header