import { AiBrain02Icon, File, Upload01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const AiExtractor = () => {
  return (
    <div className="w-[320px] hidden xl:inline shrink-0 min-h-137 p-3 border border-header-muted bg-white rounded-[6px]">
      <div className="flex gap-2 items-center mb-4">
        <HugeiconsIcon icon={AiBrain02Icon} className="text-primary-light" />
        <h4 className="text-[15px] font-semibold text-primary-light">
          AI Assistant
        </h4>
      </div>

      <p className="text-xs text-ink-2 mt-1">
        Extract organization information from documents and images.
      </p>

      <div className="h-46 rounded-[6px] bg-slate-100 border border-dashed mt-5 border-header-border flex flex-col gap-1 items-center justify-center">
        <HugeiconsIcon icon={Upload01Icon} className="bg-slate-300 h-10 w-10 p-2.5 rounded-full text-primary-light" />
        <h5 className="text-[10px] mt-2">Drop a file here to extract details</h5>
        <h5 className="text-slate-500 text-[10px]">PDF, JPG or PNG · up to 10 MB</h5>
        <button role="button" className="bg-primary-light text-white h-8 px-5 rounded-[6px] mt-1">
          Browse Files
        </button>
      </div>

      <h4 className="mt-4">Works well with</h4>

      <div className="space-y-2 mt-2">
        <div className="border border-header-muted rounded-[6px] p-2 flex items-center gap-2 text-xs text-slate-500">
          <HugeiconsIcon icon={File} size={15} />
          Registration certificate
        </div>
        <div className="border border-header-muted rounded-[6px] p-2 flex items-center gap-2 text-xs text-slate-500">
          <HugeiconsIcon icon={File} size={15} />
          Hospital license
        </div>
        <div className="border border-header-muted rounded-[6px] p-2 flex items-center gap-2 text-xs text-slate-500">
          <HugeiconsIcon icon={File} size={15} />
          Letterhead or business card
        </div>
        <div className="border border-header-muted rounded-[6px] p-2 flex items-center gap-2 text-xs text-slate-500">
          <HugeiconsIcon icon={File} size={15} />
          Tax or GST document
        </div>
      </div>

      <div className="bg-slate-100 p-4 rounded-[6px] text-xs mt-5">Review before continuing. Extracted values appear in the form on the left. Nothing is saved until you confirm.</div>
    </div>
  )
}

export default AiExtractor