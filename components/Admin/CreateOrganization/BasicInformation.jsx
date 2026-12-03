import Field from '@/components/Fields/Field'
import React from 'react'

const basicInfoFields = [
  {
    id: 'display_name',
    type: 'text',
    label: 'Organization Name',
    placeholder: 'e.g. Sunrise health organizations',
    required: true,
  },
  {
    id: 'legal_name',
    type: 'text',
    label: 'Legal Name',
    placeholder: 'As on registration documents',
    required: true,
  },
  {
    id: 'organization_code',
    type: 'text',
    label: 'Organization Code',
    placeholder: 'Unique identity code',
    required: true,
  },
  {
    id: 'registration_number',
    type: 'text',
    label: 'Registration Number',
    placeholder: 'e.g. REG-2024-00417',
    required: true,
  },
  {
    id: 'gst',
    type: 'text',
    label: 'GST Number',
    placeholder: 'e.g. 29ABCDE123F12',
  },
  {
    id: 'pan',
    type: 'text',
    label: 'PAN Number',
    placeholder: 'e.g. ABCD2154YY',
  },
  {
    id: 'year_placed',
    type: 'number',
    label: 'Year Placed',
    placeholder: 'YYYY',
  },
  {
    id: 'website',
    type: 'url',
    label: 'Website',
    placeholder: 'https://example.com',
  },
]

const contactInfoFields = [
  {
    id: 'contact',
    type: 'number',
    label: 'Phone Number',
    placeholder: '+91 9876543210',
    required: true,
  },
  {
    id: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'name@organization.com',
    required: true,
  },
]

const addressFields = [
  {
    id: 'address_line1',
    type: 'text',
    label: 'Address Line 1',
    placeholder: 'Street, building',
    required: true,
  },
  {
    id: 'address_line2',
    type: 'text',
    label: 'Address Line 2',
    placeholder: 'Area, landmark (optional)'
  },
  {
    id: 'postal_code',
    type: 'number',
    label: 'Postal Code',
    placeholder: 'Pin/Zip',
    required: true,
  },
  {
    id: 'city',
    type: 'text',
    label: 'City',
    placeholder: 'City',
    required: true,
  },
  {
    id: 'state',
    type: 'text',
    label: 'State/Region',
    placeholder: 'State',
    required: true
  },
]

const liscenseFields = [
  {
    id: 'license_number',
    type: 'text',
    label: 'License Number',
    placeholder: 'issued by health authority',
  },
  {
    id: 'license_exp_date',
    type: 'text',
    label: 'License expiry date',
    placeholder: 'dd-mm-yyyy'
  },
  {
    id: 'accreditation',
    type: 'text',
    label: 'Accreditation',
    placeholder: 'accreditation'
  },
]

const BasicInformation = ({ register }) => {
  return (
    <div>
      <div className='flex border-b border-b-header-muted pb-2'>
        <p className='border-l-5 rounded-md border-primary-light mr-2'></p>
        <h4 className='uppercase text-gray-600 font-semibold'>
          Basic Information
        </h4>
      </div>

      <div className='py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
        {basicInfoFields.map((field) => (
          <Field
            key={field.id}
            {...field}
            register={register}
          />
        ))}
      </div>

      <div className='flex border-b border-b-header-muted py-2'>
        <p className='border-l-5 rounded-md border-primary-light mr-2'></p>
        <h4 className='uppercase text-gray-600 font-semibold'>
          Contact Info
        </h4>
      </div>

      <div className='py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
        {contactInfoFields.map((field) => (
          <Field
            key={field.id}
            {...field}
            register={register}
          />
        ))}
      </div>

      <div className='flex border-b border-b-header-muted py-2'>
        <p className='border-l-5 rounded-md border-primary-light mr-2'></p>
        <h4 className='uppercase text-gray-600 font-semibold'>
          Address
        </h4>
      </div>

      <div className='py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
        {addressFields.map((field) => (
          <Field
            key={field.id}
            {...field}
            register={register}
          />
        ))}
      </div>

      <div className='flex border-b border-b-header-muted py-2'>
        <p className='border-l-5 rounded-md border-primary-light mr-2'></p>
        <h4 className='uppercase text-gray-600 font-semibold'>
          Licensing & Compliance
        </h4>
      </div>

      <div className='py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
        {liscenseFields.map((field) => (
          <Field
            key={field.id}
            {...field}
            register={register}
          />
        ))}
      </div>
    </div>
  )
}

export default BasicInformation