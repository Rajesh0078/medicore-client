import React from "react";
import { useStepper } from "./useStepper";
import {
  addressFields,
  adminContactInfoFields,
  adminPersonalInfoFields,
  basicInfoFields,
  complianceFields,
  contactInfoFields,
} from "../constants/organizationCreationFields";

const STEP1REQUIREDFIELDS = [
  ...basicInfoFields,
  ...contactInfoFields,
  ...addressFields,
  ...complianceFields,
]
  .filter((field) => field.required)
  .map((f) => f.id);

const STEP2REQUIREDFIELDS = [
  ...adminPersonalInfoFields,
  ...adminContactInfoFields,
]
  .filter((field) => field.required)
  .map((f) => f.id);

export const useCreateOrganization = ({ trigger }) => {
  const { currentStep, nextStep, previousStep, isCompleted, goToStep } =
    useStepper(4);

  const handleNextStep = async () => {
    const requiredFields = {
      0: STEP1REQUIREDFIELDS,
      2: STEP2REQUIREDFIELDS,
    };
    const isValid = await trigger(requiredFields[currentStep]);

    if (!isValid && [0, 2].includes(currentStep)) {
      return;
    }
    nextStep();
  };

  const handlePrevStep = () => {
    previousStep();
  };

  return {
    currentStep,
    handleNextStep,
    handlePrevStep,
    isCompleted,
    goToStep,
  };
};
