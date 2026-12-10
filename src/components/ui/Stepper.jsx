"use client";

export default function Stepper({ currentStep, totalSteps = 4 }) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={`Step ${currentStep} of ${totalSteps}`}
    >
      {Array.from({ length: totalSteps }, (_, idx) => {
        const stepNum = idx + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        return (
          <span
            key={stepNum}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              isActive
                ? "w-6 bg-[#14573F]"
                : isCompleted
                ? "w-3 bg-[#14573F]/55"
                : "w-3 bg-[#E0DBD0]"
            }`}
          />
        );
      })}
    </div>
  );
}
