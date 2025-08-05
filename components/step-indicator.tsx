
'use client';

import { Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/language-context';
import { useReconciliation } from '../contexts/reconciliation-context';

export function StepIndicator() {
  const { t } = useLanguage();
  const { currentStep } = useReconciliation();

  const steps = [
    { number: 1, label: t.stepIndicator.step1 },
    { number: 2, label: t.stepIndicator.step2 },
    { number: 3, label: t.stepIndicator.step3 },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                  currentStep > step.number
                    ? "bg-green-500 text-white"
                    : currentStep === step.number
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-600"
                )}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <span className="mt-2 text-sm font-medium text-gray-700">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-px mx-4 transition-colors",
                  currentStep > step.number + 1
                    ? "bg-green-500"
                    : currentStep === step.number + 1
                    ? "bg-blue-500"
                    : "bg-gray-300"
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
