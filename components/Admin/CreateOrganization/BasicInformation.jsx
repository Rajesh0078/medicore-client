
import React from 'react'
import TextField from '@/components/Fields/TextField'
import Selection from '@/components/Fields/Selection'
import { addressFields, basicInfoFields, complianceFields, contactInfoFields } from '@/lib/constants/organizationCreationFields'
import AiExtractor from './AiExtractor'

const BasicInformation = ({ register, setValue, watch, errors }) => {
  const renderSection = (title, fields, columns = 'lg:grid-cols-3') => (
    <section>
      <div className='flex border-b border-b-header-muted pb-2'>
        <p className='border-l-5 rounded-md border-primary-light mr-2' />
        <h4 className='uppercase text-gray-600 font-semibold'>
          {title}
        </h4>
      </div>

      <div className={`py-4 grid grid-cols-1 md:grid-cols-2 ${columns} gap-3`}>
        {fields.map((field) => {
          if (['text', 'number', 'date', 'email'].includes(field.type)) {
            return (
              <TextField
                key={field.id}
                {...field}
                register={register}
                errors={errors}
              />
            )
          }

          if (field.type === 'select') {
            return (
              <Selection
                key={field.id}
                {...field}
                register={register}
                setValue={setValue}
                watch={watch}
                errors={errors}
              />
            )
          }
        })}
      </div>
    </section>
  )

  return (
    <div className='flex gap-3'>
      <div className='space-y-2 panel'>
        {renderSection('Organization Identity & Business Information', basicInfoFields)}

        {renderSection('Primary Contact Information', contactInfoFields)}

        {renderSection('Registered Address', addressFields)}

        {renderSection('Corporate Licensing & Compliance', complianceFields)}
      </div>
      <AiExtractor />
    </div>
  )
}

export default BasicInformation
