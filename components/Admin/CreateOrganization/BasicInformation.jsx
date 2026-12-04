
import React from 'react'
import TextField from '@/components/Fields/TextField'
import Selection from '@/components/Fields/Selection'

const basicInfoFields = [
  {
    id: 'display_name',
    type: 'text',
    label: 'Organization Name',
    placeholder: 'e.g. Sunrise Healthcare',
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
    placeholder: 'Auto-generated unique code',
    required: true,
  },
  {
    id: 'legal_entity_type',
    type: 'select',
    label: 'Legal Entity Type',
    placeholder: 'e.g. Private Limited Company',
    required: true,
    searchable: true,
    options: [
      { label: 'Private Limited Company', value: 'private_limited' },
      { label: 'Public Limited Company', value: 'public_limited' },
      { label: 'Limited Liability Partnership', value: 'llp' },
      { label: 'Partnership', value: 'partnership' },
      { label: 'Proprietorship', value: 'proprietorship' },
      { label: 'Trust', value: 'trust' },
      { label: 'Society', value: 'society' },
      { label: 'Government Organization', value: 'government' },
      { label: 'Other', value: 'other' },
    ]
  },
  {
    id: 'organization_category',
    type: 'select',
    label: 'Organization Category',
    placeholder: 'e.g. Healthcare Provider',
    required: true,
    searchable: true,
    options: [
      { label: 'Healthcare Provider', value: 'healthcare_provider' },
      { label: 'Healthcare Network', value: 'healthcare_network' },
      { label: 'Healthcare Management Group', value: 'management_group' },
      { label: 'Other', value: 'other' },
    ]
  },
  {
    id: 'registration_number',
    type: 'text',
    label: 'Registration Number',
    placeholder: 'e.g. REG-2024-00417',
    required: true,
  },
  {
    id: 'registration_authority',
    type: 'text',
    label: 'Registration Authority',
    placeholder: 'e.g. Ministry of Corporate Affairs',
  },
  {
    id: 'country_of_incorporation',
    type: 'text',
    label: 'Country of Incorporation',
    placeholder: 'e.g. India',
    required: true,
  },
  {
    id: 'gst',
    type: 'text',
    label: 'GST Number',
    placeholder: 'e.g. 29ABCDE123F1Z5',
  },
  {
    id: 'pan',
    type: 'text',
    label: 'PAN Number',
    placeholder: 'e.g. ABCDE1234F',
  },
  {
    id: 'year_established',
    type: 'number',
    label: 'Year Established',
    placeholder: 'YYYY',
    min: 1947,
    max: new Date().getFullYear(),
    step: 1,
  },
  {
    id: 'website',
    type: 'text',
    label: 'Website',
    placeholder: 'https://example.com',
    validation: {
      pattern: {
        value: /^https?:\/\/.+\..+/,
        message: 'Enter a valid website URL',
      },
    },
  },
]

const contactInfoFields = [
  {
    id: 'primary_contact_person',
    type: 'text',
    label: 'Primary Contact Person',
    placeholder: 'Full name',
    required: true,
  },
  {
    id: 'contact_designation',
    type: 'text',
    label: 'Contact Designation',
    placeholder: 'e.g. Managing Director',
    required: true,
  },
  {
    id: 'phone',
    type: 'text',
    label: 'Phone Number',
    placeholder: '+91 9876543210',
    required: true,
  },
  {
    id: 'email',
    type: 'email',
    label: 'Official Email',
    placeholder: 'name@organization.com',
    required: true,
  },
  {
    id: 'alternate_phone',
    type: 'text',
    label: 'Alternate Phone Number',
    placeholder: '+91 9876543210',
  },
  {
    id: 'alternate_email',
    type: 'email',
    label: 'Alternate Email',
    placeholder: 'alternate@organization.com',
  },
]

const addressFields = [
  {
    id: 'address_type',
    type: 'text',
    label: 'Address Type',
    placeholder: 'e.g. Registered Office',
    required: true,
  },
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
    placeholder: 'Area, landmark (optional)',
  },
  {
    id: 'pincode',
    type: 'text',
    label: 'Postal Code',
    placeholder: 'PIN / ZIP Code',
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
    id: 'district',
    type: 'text',
    label: 'District',
    placeholder: 'District',
  },
  {
    id: 'state',
    type: 'text',
    label: 'State / Region',
    placeholder: 'State',
    required: true,
  },
  {
    id: 'country',
    type: 'text',
    label: 'Country',
    placeholder: 'Country',
    required: true,
  },
]

const complianceFields = [
  {
    id: 'registration_issue_date',
    type: 'date',
    label: 'Registration Issue Date',
  },
  {
    id: 'license_number',
    type: 'text',
    label: 'Corporate License / Certificate Number',
    placeholder: 'Issued by relevant authority',
  },
  {
    id: 'license_exp_date',
    type: 'date',
    label: 'License Expiry Date',
  },
  {
    id: 'accreditation',
    type: 'text',
    label: 'Corporate Accreditation',
    placeholder: 'e.g. Relevant accreditation',
  },
]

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
              />
            )
          }
        })}
      </div>
    </section>
  )

  return (
    <div className='space-y-2'>
      {renderSection('Organization Identity & Business Information', basicInfoFields)}

      {renderSection('Primary Contact Information', contactInfoFields)}

      {renderSection('Registered Address', addressFields)}

      {renderSection('Corporate Licensing & Compliance', complianceFields)}
    </div>
  )
}

export default BasicInformation
