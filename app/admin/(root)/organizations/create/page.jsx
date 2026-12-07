"use client";
import React, { useEffect, useState } from "react";
import { ArrowRight03Icon, Back, LicenseDraftIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import BasicInformation from "@/components/Admin/CreateOrganization/BasicInformation";
import HorizontalStepper from "@/components/Admin/HorizontalStepper";
import { useCreateOrganization } from "@/lib/hooks/useCreateOrganization";
import SelectPlan from "@/components/Admin/CreateOrganization/SelectPlan";
import AdminUserCreation from "@/components/Admin/CreateOrganization/AdminUserCreation";
import ReviewAndCreate from "@/components/Admin/CreateOrganization/ReviewAndCreate";
import { createOrganizationAction } from "@/lib/actions/admin/organizationsAction";

const CreateOrganization = () => {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);

  const { register, setValue, watch, formState: { errors }, trigger, getValues, handleSubmit, reset } = useForm({
    mode: 'onChange',
    shouldUnregister: false,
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

  const { handleNextStep, handlePrevStep, currentStep, goToStep, isCompleted } = useCreateOrganization({ trigger });

  const handleBack = () => router.push('/admin/organizations');

  const onSubmit = async (data) => {
    if (isCreating) return;

    const payload = {
      ...data,
      organization_code: `org-${data.organization_code?.replaceAll(' ', '-').toLowerCase()}`,
      user: {
        'first_name': data.first_name,
        'last_name': data.first_name,
        'email': data.user_email,
        'phone': data.user_phone,
      },
      plan: {
        "plan_id": 1,
        "billing_cycle": "monthly",
        "number_of_cycles": 1
      }
    };

    setIsCreating(true);

    try {
      const result = await createOrganizationAction(payload);

      if (!result?.success) {
        return;
      }
      reset();
      goToStep(0);
      router.back();

    } catch (error) {
    }
  };

  return (
    <>

      {isCreating && (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-slate-950/35 px-4 backdrop-blur-[2px]" aria-live="polite" aria-busy="true">
          <div className="w-full max-w-97.5 rounded-[6px] border border-header-muted bg-white p-7 text-center">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
              <span className="absolute inset-0 rounded-full border-[3px] border-blue-100" />
              <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-primary-light" />
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary-light">
                <HugeiconsIcon icon={LicenseDraftIcon} size={22} />
              </span>
            </div>
            <h3 className="mt-5 text-base font-semibold text-gray-800">Setting up your organization</h3>
            <p className="mx-auto mt-2 max-w-72.5 text-sm leading-6 text-gray-500">
              Creating the organization, administrator account, and subscription. This may take a moment.
            </p>
            <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-primary-light">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-light" />
              Please keep this window open
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3 w-full items-start">
        <div className="w-full flex flex-col gap-3">
          <div className="w-full flex gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="w-10 h-10 border flex items-center justify-center rounded-[6px] text-[#5c6373] border-header-muted bg-white transition-colors"
            >
              <HugeiconsIcon icon={Back} size={25} />
            </button>
            <HorizontalStepper currentStep={currentStep} goToStep={goToStep} isCompleted={isCompleted} />
          </div>
          <form>
            <div>
              {currentStep === 0 && <BasicInformation register={register} setValue={setValue} watch={watch} errors={errors} />}
              {currentStep === 1 && <SelectPlan />}
              {currentStep === 2 && <AdminUserCreation register={register} setValue={setValue} watch={watch} errors={errors} />}
              {currentStep === 3 && <ReviewAndCreate getValues={getValues} />}
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="text-gray-600 text-xs">Step {currentStep + 1} of 4 | Fields marked * are required</div>
              <div className="flex gap-2">
                {
                  currentStep === 0 ? (
                    <button type="button" onClick={handleBack} disabled={isCreating} className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px] disabled:cursor-not-allowed disabled:opacity-50">
                      Cancel
                    </button>
                  ) : (
                    <button type="button" onClick={handlePrevStep} disabled={isCreating} className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px] disabled:cursor-not-allowed disabled:opacity-50">
                      Back
                    </button>
                  )
                }
                <button type="button" className="bg-white border border-header-muted text-gray-700 h-8 px-4 rounded-[6px]">
                  <HugeiconsIcon icon={LicenseDraftIcon} size={16} className="inline mr-2" />
                  Save as draft
                </button>
                {
                  currentStep === 3 ? (
                    <button
                      onClick={handleSubmit(onSubmit)}
                      type="button"
                      disabled={isCreating}
                      className="bg-primary-light text-white h-8 px-5 rounded-[6px] inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isCreating && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                      {isCreating ? "Creating..." : "Create Organization"}
                    </button>
                  ) : (
                    <button onClick={handleNextStep} type="button" className="bg-primary-light text-white h-8 px-5 rounded-[6px]">
                      Next
                      <HugeiconsIcon icon={ArrowRight03Icon} size={18} className="inline ml-1" />
                    </button>
                  )
                }
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateOrganization;
