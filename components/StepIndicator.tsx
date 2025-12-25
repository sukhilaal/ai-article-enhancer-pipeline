
import React from 'react';
import { ProcessStep } from '../types';

interface StepIndicatorProps {
  currentStep: ProcessStep;
}

const STEPS: { key: ProcessStep; label: string }[] = [
  { key: 'fetching_laravel', label: 'Fetch Article' },
  { key: 'searching_google', label: 'Search Google' },
  { key: 'analyzing_content', label: 'Analyze Competition' },
  { key: 'rewriting', label: 'Rewrite Content' },
  { key: 'publishing', label: 'Publish Update' },
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const getStepIndex = (step: ProcessStep) => STEPS.findIndex(s => s.key === step);
  const currentIndex = getStepIndex(currentStep);

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
        {STEPS.map((step, idx) => {
          const isCompleted = currentIndex > idx || currentStep === 'completed';
          const isActive = currentIndex === idx;

          return (
            <div key={step.key} className="flex flex-col items-center">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  isCompleted ? 'bg-green-500 text-white' : 
                  isActive ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 
                  'bg-white border-2 border-slate-200 text-slate-400'
                }`}
              >
                {isCompleted ? '✓' : idx + 1}
              </div>
              <span className={`mt-2 text-xs font-medium whitespace-nowrap ${isActive ? 'text-blue-600' : 'text-slate-500'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
