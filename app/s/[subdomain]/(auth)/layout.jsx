import { Tick } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const layout = ({ children }) => {
  return (
    <div className='p-2 flex min-h-dvh gap-4 bg-white'>
      <div className='basis-[70%] hidden xl:inline rounded-xl bg-linear-to-br from-[#041d51] to-[#2256da] text-white p-10 pr-20'>
        <div className='flex gap-1 items-center'>
          <div className='relative h-8 w-8'>
            <div className='h-8 w-8 bg-white rounded-full absolute'></div>
            <div className='h-7 w-7 bg-transparent border-5 border-[#041d51] rounded-full absolute left-1.5 top-0.5'></div>
          </div>
          <div className='text-xl font-bold'>
            MediCore
          </div>
        </div>
        <div className='mt-[26%]'>
          <div className='text-4xl font-bold'>One platform for every facility, team and asset.</div>
          <h3 className='mt-4 text-[12px]! text-slate-300!'>Run work orders, inventory, maintenance and compliance across hospitals, labs and pharmacies, with a complete audit trail.</h3>
          <div className='mt-8 flex flex-col gap-4'>
            <div className='flex items-center gap-3 text-[16px] font-medium'>
              <HugeiconsIcon icon={Tick} className='h-8 w-8 rounded-full bg-slate-300/20 border border-slate-500 p-1' />
              Facilities, people and departments in one place
            </div>
            <div className='flex items-center gap-3 text-[16px] font-medium'>
              <HugeiconsIcon icon={Tick} className='h-8 w-8 rounded-full bg-slate-300/20 border border-slate-500 p-1' />
              Stock, assets and preventive maintenance under control
            </div>
            <div className='flex items-center gap-3 text-[16px] font-medium'>
              <HugeiconsIcon icon={Tick} className='h-8 w-8 rounded-full bg-slate-300/20 border border-slate-500 p-1' />
              Role-based access with an audit trail for every action
            </div>
          </div>
        </div>
      </div>
      <div className='basis-full p-4 xl:p-0'>{children}</div>
    </div>
  )
}

export default layout