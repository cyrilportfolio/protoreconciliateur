
'use client';

import { useEffect } from 'react';
import { Building2 } from 'lucide-react';
import { LanguageSelector } from '../../components/language-selector';
import { StepIndicator } from '../../components/step-indicator';
import { useReconciliation } from '../../contexts/reconciliation-context';
import { Step1FileLoading } from '../../components/steps/step1-file-loading';
import { Step2Processing } from '../../components/steps/step2-processing';
import { Step3Results } from '../../components/steps/step3-results';

export default function ReconciliationPage() {
  const { currentStep } = useReconciliation();

  const getCurrentStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <Step1FileLoading />;
      case 2:
        return <Step2Processing />;
      case 3:
        return <Step3Results />;
      default:
        return <Step1FileLoading />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ReconciliBank</h1>
            </div>
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Step Indicator */}
      <StepIndicator />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        {getCurrentStepComponent()}
      </main>
    </div>
  );
}
