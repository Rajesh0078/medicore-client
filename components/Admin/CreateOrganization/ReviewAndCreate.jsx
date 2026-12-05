import { Building02Icon, CheckCircle, Edit03Icon, Email, Luggage01Icon, Phone, User } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Image from 'next/image'
import React from 'react'

const ReviewAndCreate = ({ getValues }) => {
  return (
    <div className="flex flex-col xl:flex-row gap-3">

      <div className='w-full space-y-3'>
        {/* Main Content */}
        <div className="panel flex-1 min-w-0 p-0! space-y-3 h-min">
          <div className='flex-between-center p-3 border-b border-header-muted'>
            <div className='flex gap-2 items-center'>
              <div className='h-8 w-8 bg-blue-100 flex rounded-[6px]'>
                <HugeiconsIcon icon={Building02Icon} size={20} className='m-auto' />
              </div>
              <h5 className='text-[15px] font-semibold text-gray-700'>Orgaization Details</h5>
            </div>
            <button className='border border-header-muted rounded-[6px] p-1 px-3 flex items-center gap-1.5 text-sm!'>
              <HugeiconsIcon icon={Edit03Icon} size={14} />
              Edit
            </button>
          </div>
          <div className='p-4 pt-2!'>
            <div className='grid grid-cols-4 gap-4'>
              <div className='flex flex-col gap-1'>
                <div className='text-slate-500 uppercase text-xs'>Organization Name</div>
                <span className='font-medium'>{getValues('display_name') || '-'}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <div className='text-slate-500 uppercase text-xs'>Legal Name</div>
                <span className='font-medium'>{getValues('legal_name') || '-'}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <div className='text-slate-500 uppercase text-xs'>Organization Code</div>
                <span className='font-medium'>{getValues('organization_code') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700'>
                <div className='text-slate-500 uppercase text-xs'>Legally entity type</div>
                <span className='font-medium'>{getValues('legal_entity_type') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700 capitalize'>
                <div className='text-slate-500 uppercase text-xs'>Organization Category</div>
                <span className='font-medium'>{getValues('organization_category')?.replace('_', ' ') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700'>
                <div className='text-slate-500 uppercase text-xs'>Registration Number</div>
                <span className='font-medium'>{getValues('registration_number') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1'>
                <div className='text-slate-500 uppercase text-xs'>country of incorporation</div>
                <span className='font-medium'>{getValues('country_of_incorporation') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700'>
                <div className='text-slate-500 uppercase text-xs'>Website</div>
                <span className='font-medium'>{getValues('website')?.replace('_', ' ') || '-'}</span>
              </div>
              <div className='flex flex-col gap-1 text-gray-700'>
                <div className='text-slate-500 uppercase text-xs'>Contact person</div>
                <span className='font-medium'>{getValues('primary_contact_person') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700 capitalize'>
                <div className='text-slate-500 uppercase text-xs'>Designation</div>
                <span className='font-medium'>{getValues('contact_designation')?.replace('_', ' ') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1 text-gray-700'>
                <div className='text-slate-500 uppercase text-xs'>Official Email</div>
                <span className='font-medium'>{getValues('email') || '-'}</span>
              </div>

              <div className='flex flex-col gap-1'>
                <div className='text-slate-500 uppercase text-xs'>Contact phone</div>
                <span className='font-medium'>{getValues('phone') || '-'}</span>
              </div>
            </div>
            <div className='flex flex-col gap-1 text-gray-700 pt-4'>
              <div className='text-slate-500 uppercase text-xs'>Address</div>
              <div className='space-x-2 font-medium'>
                <span>{getValues('address_line1') || '-'},</span>
                <span>{getValues('address_line2') || '-'},</span>
                <span>{getValues('city') || '-'},</span>
                <span>{getValues('state') || '-'},</span>
                <span>{getValues('country') || '-'},</span>
                <span>{getValues('pincode') || '-'}</span>
              </div>
            </div>
          </div>
        </div>
        {/* Main Content */}
        <div className="panel flex-1 min-w-0 p-0! space-y-3 h-min">
          <div className='flex-between-center p-3 border-b border-header-muted'>
            <div className='flex gap-2 items-center'>
              <div className='h-8 w-8 bg-blue-100 flex rounded-[6px]'>
                <HugeiconsIcon icon={User} size={20} className='m-auto' />
              </div>
              <h5 className='text-[15px] font-semibold text-gray-700'>Orgaization Admin</h5>
            </div>
            <button className='border border-header-muted rounded-[6px] p-1 px-3 flex items-center gap-1.5 text-sm!'>
              <HugeiconsIcon icon={Edit03Icon} size={14} />
              Edit
            </button>
          </div>
          <div className='flex justify-between gap-4 p-4 pt-2!'>
            <div className='font-semibold'>{getValues('first_name')} {getValues('last_name')}</div>

            <div className='font-semibold flex items-center gap-2'>
              <HugeiconsIcon icon={Email} className='text-slate-500' size={20} />
              {getValues('user_email') || '-'}
            </div>

            <div className='font-semibold flex items-center gap-2 text-gray-700'>
              <HugeiconsIcon icon={Phone} className='text-slate-500' size={20} />
              {getValues('user_phone') || '-'}
            </div>

            <div className='font-semibold flex items-center gap-2 text-gray-700'>
              <HugeiconsIcon icon={Luggage01Icon} className='text-slate-500' size={20} />
              {getValues('designation') || '-'}
            </div>
          </div>
        </div>
      </div>

      <aside className="w-full xl:w-85 xl:shrink-0 space-y-3">
        <div className="p-4 border border-header-muted bg-white rounded-[6px] flex flex-col">
          <Image height={30} width={30} alt='hospital' src='/images/hospital.svg' className='w-[60%] mx-auto' />
          <div className='text-xl font-semibold mt-2'>
            You&apos;re all set!
          </div>
          <p className='text-xs text-gray-600'>A new organization will be created with the selected subscriptionplan and admin user.</p>
          <div className='w-full border-t border-header-muted h-px my-4'></div>
          <div className='space-y-2.5'>
            <div className='flex text-xs items-center gap-2'>
              <HugeiconsIcon icon={CheckCircle} className='text-green-600' />
              <div className='ml-1 font-medium'>Organization information</div>
              -
              <div className='text-slate-600'>Completed</div>
            </div>
            <div className='flex text-xs items-center gap-2'>
              <HugeiconsIcon icon={CheckCircle} className='text-green-600' size={24} />
              <div className='ml-1 font-medium'>Subscription plan</div>
              -
              <div className='text-slate-600'>Complete</div>
            </div>
            <div className='flex text-xs items-center gap-2'>
              <HugeiconsIcon icon={CheckCircle} className='text-green-600 min-w-6' size={24} />
              <div className='ml-1 font-medium min-w-17'>Admin User</div>
              -
              <div className='text-slate-600'>{getValues('first_name')} {getValues('last_name')}</div>
            </div>
          </div>
        </div>

      </aside>
    </div>
  )
}

export default ReviewAndCreate