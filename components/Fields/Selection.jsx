
'use client'

import React, { useEffect, useRef, useState } from 'react'

const Selection = ({
  id,
  label,
  placeholder = 'Select an option',
  options = [],
  required = false,
  register,
  setValue,
  watch,
  disabled = false,
  searchable = false,
  className = '',
  errors = {}
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('');

  const error = errors?.[id];

  const dropdownRef = useRef(null)

  const selectedValue = watch(id) || ''

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  )

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false)
        setSearch('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSelect = (value) => {
    setValue(id, value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })

    setIsOpen(false)
    setSearch('')
  }

  return (
    <div
      ref={dropdownRef}
      className={`relative flex flex-col ${className}`}
    >
      <label className="text-xs font-medium text-gray-700">
        {label}
        {required && (
          <span className="text-red-600 ml-1">*</span>
        )}
      </label>

      {/* Registered field for React Hook Form */}
      <input
        type="hidden"
        {...register(id, {
          required: required ? `${label} is required` : false,
        })}
      />

      {/* Dropdown Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full pl-3 pr-2 h-8 rounded-[6px] border mt-1
          flex items-center justify-between text-left text-xs!
          outline-none
          ${isOpen
            ? 'border-primary-light'
            : 'border-gray-200'
          }
          ${disabled
            ? 'bg-gray-100 cursor-not-allowed'
            : 'bg-white hover:border-gray-300'
          }
          ${error ? 'border-red-600 hover:border-red-600' : ''}`
        }
      >
        <span
          className={
            selectedOption
              ? 'text-gray-900 font-semibold'
              : 'text-slate-400 text-xs'
          }
        >
          {selectedOption?.label || placeholder}
        </span>

        <svg
          className={`w-4 h-3.5 text-slate-400 transition-transform
            ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown Options */}
      {isOpen && !disabled && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50
          bg-white border border-gray-200 rounded-md shadow-lg
          overflow-hidden">

          {searchable && (
            <div className="p-2 border-b border-header-muted bg-white">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search options..."
                className="w-full px-2.5 h-8 text-xs! rounded-[6px]
                  border border-header-muted outline-none bg-slate-50
                  focus:border-primary-light placeholder:text-slate-400 placeholder:text-xs"
              />
            </div>
          )}

          <div className="max-h-48 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`w-full px-3 py-2 text-left text-xs!
                    transition-colors
                    ${selectedValue === option.value
                      ? 'bg-blue-50 text-primary-light font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  {option.label}
                </button>
              ))
            ) : (
              <p className="px-3 py-3 text-xs text-gray-400 text-center">
                No options found
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Selection
