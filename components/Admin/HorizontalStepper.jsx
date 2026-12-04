import { useStepper } from '@/lib/hooks/useStepper';
import React from 'react';

const steps = [
  { title: "Organization Details", description: "Basic information" },
  { title: "Select Plan", description: "Organization details" },
  { title: "Admin User", description: "Facility configuration" },
  { title: "Review & Create", description: "Review and submit" },
];

const HorizontalStepper = () => {
  const {
    currentStep,
    goToStep,
    isCompleted,
  } = useStepper(steps.length);
  return (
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
  )
}

export default HorizontalStepper