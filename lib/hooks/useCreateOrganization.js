import React from "react";
import { useStepper } from "./useStepper";
import {
  addressFields,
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

export const useCreateOrganization = ({ trigger }) => {
  const { currentStep, nextStep, previousStep, isCompleted, goToStep } =
    useStepper(4);

  const handleNextStep = async () => {
    const isValid = await trigger(STEP1REQUIREDFIELDS);

    if (!isValid) {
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
