
"use client";

import BasicInformation from "@/components/Admin/CreateOrganization/BasicInformation";
import { useStepper } from "@/lib/hooks/useStepper";
import { AiBrain02Icon, Back, File, Upload01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

const steps = [
  { title: "Organization Details", description: "Basic information" },
  { title: "Select Plan", description: "Organization details" },
  { title: "Admin User", description: "Facility configuration" },
  { title: "Review & Create", description: "Review and submit" },
];

const CreateOrganization = () => {
  const router = useRouter();
  const { register, setValue, watch, formState: { errors }, } = useForm({
    mode: 'onChange',
    defaultValues: {
      // Organization Identity & Business Information
      display_name: '',
      legal_name: '',
      organization_code: '',
      legal_entity_type: '',
      organization_category: '',
      registration_number: '',
      registration_authority: '',
      country_of_incorporation: '',
      gst: '',
      pan: '',
      year_established: '',
      website: '',

      // Primary Contact Information
      primary_contact_person: '',
      contact_designation: '',
      phone: '',
      email: '',
      alternate_phone: '',
      alternate_email: '',

      // Registered Address
      address_type: '',
      address_line1: '',
      address_line2: '',
      pincode: '',
      city: '',
      district: '',
      state: '',
      country: '',

      // Corporate Licensing & Compliance
      registration_issue_date: '',
      license_number: '',
      license_exp_date: '',
      accreditation: '',
    },
  })

  const {
    currentStep,
    goToStep,
    isCompleted,
  } = useStepper(steps.length);

  return (
    <div className="flex gap-3 w-full items-start">
      <div className="w-full flex flex-col gap-3">
        <div className="w-full flex gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/organizations')}
            className="w-10 h-10 border flex items-center justify-center rounded-[6px] text-[#5c6373] border-header-muted bg-white transition-colors"
          >
            <HugeiconsIcon icon={Back} size={22} />
          </button>

          <div className="flex items-center flex-1 min-w-0 h-10 rounded-[6px] overflow-hidden">

            {steps.map((step, index) => {
              const active = currentStep === index;
              const completed = isCompleted(index);

              const isFirst = index === 0;
              const isLast = index === steps.length - 1;

              // Outer shape: creates the border
              const outerClip = isFirst
                ? "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)"
                : isLast
                  ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 14px 50%)"
                  : "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)";

              // Inner shape: creates the white surface
              const innerClip = isFirst
                ? "polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%)"
                : isLast
                  ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 13px 50%)"
                  : "polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%, 13px 50%)";

              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => goToStep(index)}
                  aria-current={active ? "step" : undefined}
                  className="relative flex-1 min-w-0 h-full p-0 bg-header-muted cursor-pointer overflow-hidden"
                  style={{
                    clipPath: outerClip,
                    marginLeft: isFirst ? 0 : "-14px",
                    zIndex: steps.length - index,
                  }}
                >
                  <div
                    className="absolute inset-px flex items-center justify-center gap-3 px-4"
                    style={{
                      background: completed
                        ? "white"
                        : active
                          ? "#2256da"
                          : "white",

                      clipPath: innerClip,
                    }}
                  >
                    {/* Step Number */}
                    <div
                      className={`shrink-0 h-6 w-6 rounded-full border flex items-center justify-center text-[13px] font-medium ${completed
                        ? "bg-primary-light border-primary-light text-white"
                        : active ? " text-white"
                          : "bg-white border-[#5c6373]! text-[#5c6373]!"
                        }`}
                    >
                      {completed ? "✓" : index + 1}
                    </div>

                    {/* Step Information */}
                    <div className="min-w-0 text-left">
                      <h3
                        className={`text-[13px]! font-semibold leading-5 truncate ${completed
                          ? "text-[#5c6373]!"
                          : active ? "text-white!"
                            : "text-[#5c6373]!"
                          }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <form>
          <div className="p-4 mb-3 bg-white border border-header-muted rounded-[6px]">
            {
              currentStep === 0 && (
                <BasicInformation register={register} setValue={setValue} watch={watch} errors={errors} />
              )
            }
          </div>

          <div className="flex justify-between items-center">
            <div className="text-gray-400 text-xs">Step {currentStep + 1} of 4 | Fields marked * are required</div>
            <div className="flex gap-2">
              {
                currentStep === 0 ? (
                  <button type="button" className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px]">
                    Cancel
                  </button>
                ) : (
                  <button type="button" onClick={() => goToStep(currentStep - 1)} className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px]">
                    Back
                  </button>
                )
              }
              <button type="button" className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px]">
                Save as draft
              </button>
              <button onClick={() => goToStep(currentStep + 1)} type="button" className="bg-primary-light text-white h-8 px-5 rounded-[6px]">
                Next
              </button>
            </div>
          </div>
        </form>
      </div>


      {/* AI Sidebar */}
      <div className="w-[320px] shrink-0 min-h-137 p-3 border border-header-muted bg-white rounded-[6px]">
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
    </div>
  );
};

export default CreateOrganization;
