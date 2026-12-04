
import React, { useState } from 'react'
import { CheckFreeIcons, Layers01Icon, Plant01Icon, ZapIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

const plans = [
  {
    id: 'free',
    name: 'Free',
    description: 'Get started with essential tools for small facilities.',
    icon: Plant01Icon,
    iconStyle: 'bg-green-100 text-green-700',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Up to 1 facility',
      'Up to 10 users',
      'Inventory management (basic)',
      'Work orders (basic)',
      'Document management (limited)',
      'Email support',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    description: 'Core operations for growing healthcare organizations.',
    icon: Layers01Icon,
    iconStyle: 'bg-sky-100 text-sky-700',
    monthlyPrice: 5999,
    yearlyPrice: 4999,
    discount: '17%',
    features: [
      'Up to 3 facilities',
      'Up to 50 users',
      'Inventory management',
      'Work orders & preventive maintenance',
      'Staff management',
      'Document management (up to 10 GB)',
      'Standard support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Advanced operations, automation and multi-facility management.',
    icon: ZapIcon,
    iconStyle: 'bg-blue-100 text-blue-700',
    monthlyPrice: 12499,
    yearlyPrice: 9999,
    discount: '20%',
    popular: true,
    features: [
      'Up to 10 facilities',
      'Up to 200 users',
      'Full operations management',
      'Preventive maintenance & asset management',
      'Advanced inventory & resource management',
      'Reports & analytics',
      'Role-based access control (RBAC)',
      'API access & integrations',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'A scalable solution for large healthcare networks.',
    icon: Plant01Icon,
    iconStyle: 'bg-purple-100 text-purple-700',
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      'Unlimited facilities',
      'Unlimited users',
      'All Professional features',
      'Multi-organization management',
      'Advanced security & compliance',
      'Custom integrations & SSO',
      'Dedicated account manager',
      '24 × 7 premium support',
    ],
  },
]

const CheckIcon = () => (
  <HugeiconsIcon icon={CheckFreeIcons} size={20} className='text-green-600' />
)

const SelectPlan = ({ onSelectPlan }) => {
  const [recurring, setRecurring] = useState('monthly')
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const handleSelectPlan = (plan) => {
    if (plan.id === 'enterprise') return

    setSelectedPlan(plan.id)

    onSelectPlan?.({
      planId: plan.id,
      billingCycle: recurring,
      price:
        recurring === 'monthly'
          ? plan.monthlyPrice
          : plan.yearlyPrice,
    })
  }

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN').format(price)

  return (
    <div className="w-full">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">
        <div>
          <h2 className="text-[16px] font-semibold">
            Select Subscription Plan
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Choose a plan that best fits your organization&apos;s size and
            operational needs.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center self-start sm:self-auto text-xs border border-header-muted bg-header-glass rounded-[6px] p-1 shrink-0">

          <button
            type="button"
            onClick={() => setRecurring('monthly')}
            className={`px-3 py-2 rounded-[5px] transition-all ${recurring === 'monthly'
              ? 'bg-primary-light text-white shadow-sm'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setRecurring('yearly')}
            className={`px-3 py-2 rounded-[5px] transition-all ${recurring === 'yearly'
              ? 'bg-primary-light text-white shadow-sm'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            Annual
            <span className="px-2 py-1 bg-green-200 text-green-800 ml-1 rounded-[5px]">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-5 items-stretch">

        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id
          const price =
            recurring === 'monthly'
              ? plan.monthlyPrice
              : plan.yearlyPrice

          const originalPrice =
            recurring === 'monthly'
              ? null
              : plan.monthlyPrice

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-lg border p-4 transition-all duration-200 ${plan.popular
                ? 'border-primary-light bg-blue-50/40 shadow-md ring-1 ring-primary-light'
                : isSelected
                  ? 'border-primary-light bg-white shadow-sm'
                  : 'border-header-muted bg-white shadow-xs hover:border-primary-light/50'
                }`}
            >

              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="bg-primary-light text-white text-[11px] font-semibold px-4 py-1.5 rounded-full shadow-sm">
                    ★ Most Popular
                  </span>
                </div>
              )}

              {/* Plan Information */}
              <div className="flex gap-3 items-start mt-1 min-h-19">

                <div
                  className={`w-12 h-12 shrink-0 rounded-[6px] flex items-center justify-center ${plan.iconStyle}`}
                >
                  <HugeiconsIcon
                    icon={plan.icon}
                    size={25}
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[17px]! font-bold! text-gray-900!">
                    {plan.name}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {plan.description}
                  </p>
                </div>
              </div>

              {/* Pricing */}
              <div className="mt-4 ">

                {price === null ? (
                  <div className="text-[23px] font-bold text-gray-900">
                    Custom Pricing
                  </div>
                ) : (
                  <>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-[27px] font-bold text-gray-900">
                        ₹{formatPrice(price)}
                      </span>

                      <span className="text-xs text-gray-600">
                        / month
                      </span>

                      {originalPrice > price && (
                        <span className="text-xs text-gray-400 line-through">
                          ₹{formatPrice(originalPrice)}
                        </span>
                      )}

                      {recurring === 'yearly' && plan.discount && (
                        <span className="text-[10px] font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-md">
                          Save {plan.discount}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-header-muted my-3" />

              {/* Features */}
              <div className="flex-1 space-y-3">
                {plan.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 text-xs text-gray-700 leading-relaxed"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action */}
              <div className="mt-6 pt-2">

                {plan.id === 'enterprise' ? (
                  <button
                    type="button"
                    className="w-full border border-primary-light text-primary-light hover:bg-blue-50 font-semibold text-xs! rounded-[6px] h-8 transition-colors"
                  >
                    Contact Sales
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full rounded-[6px] h-8 text-xs! font-semibold transition-all ${isSelected
                      ? 'bg-primary-light text-white hover:bg-primary'
                      : 'border border-primary-light text-primary-light hover:bg-blue-50'
                      }`}
                  >
                    {isSelected ? '✓ Selected' : `Select ${plan.name}`}
                  </button>
                )}

              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default SelectPlan
