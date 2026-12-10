import { useAdminNavigation } from '@/lib/hooks/useAdminNavigation'
import { Shield02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const PageSectionTitle = () => {
  const { title, actions, description, handleHeaderAction } = useAdminNavigation()
  return (
    <section className="flex xl:hidden flex-col justify-between gap-3 rounded-[6px] border border-header-muted bg-white px-4 py-3 sm:flex-row sm:items-center flex-wrap">
      <div className="flex items-start gap-3">
        <span className="flex md:h-11 md:w-11 p-2 shrink-0 items-center justify-center rounded-[6px] bg-blue-50 text-blue-800">
          <HugeiconsIcon icon={Shield02Icon} size={25} />
        </span>
        <div className='mt-0.5'>
          <h2 className="text-sm! md:text-lg font-semibold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-0.5 text-[10px]! md:text-xs! text-slate-600">
            {description}
          </p>
        </div>
      </div>
      {
        actions.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {
              actions.map(action => {
                return <button key={action.key} type="button" onClick={() => handleHeaderAction(action.key)} className={`transition-colors px-4 py-1 text-[13px]! border rounded min-w-fit ${action.type === 'primary' ? 'bg-primary-light text-white border-transparent' : 'bg-header-glass border-header-border'}`}>
                  {action.icon && <HugeiconsIcon icon={action.icon} className="inline font-bold mr-1 mb-0.5" size={15} />}
                  {action.label}
                </button>
              })
            }
          </div>
        )
      }
    </section>
  )
}

export default PageSectionTitle