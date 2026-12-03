"use client";

import { useState, useCallback } from "react";

export const useStepper = (totalSteps, initialStep = 0) => {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [completedSteps, setCompletedSteps] = useState([]);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const goToStep = useCallback(
    (step) => {
      if (step < 0 || step >= totalSteps) return;

      setCurrentStep(step);
    },
    [totalSteps],
  );

  const nextStep = useCallback(() => {
    if (isLastStep) return;

    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep],
    );

    setCurrentStep((prev) => prev + 1);
  }, [currentStep, isLastStep]);

  const previousStep = useCallback(() => {
    if (isFirstStep) return;

    setCurrentStep((prev) => prev - 1);
  }, [isFirstStep]);

  const completeStep = useCallback(
    (step = currentStep) => {
      setCompletedSteps((prev) =>
        prev.includes(step) ? prev : [...prev, step],
      );
    },
    [currentStep],
  );

  const resetStepper = useCallback(() => {
    setCurrentStep(initialStep);
    setCompletedSteps([]);
  }, [initialStep]);

  const isCompleted = useCallback(
    (step) => completedSteps.includes(step),
    [completedSteps],
  );

  return {
    currentStep,
    completedSteps,
    totalSteps,
    isFirstStep,
    isLastStep,
    goToStep,
    nextStep,
    previousStep,
    completeStep,
    resetStepper,
    isCompleted,
  };
};
