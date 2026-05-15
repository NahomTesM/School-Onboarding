'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OnboardingStep, type OrganizationDetails } from '@/src/types';
import AuthScreen from '@/src/components/AuthScreen';
import DetailsScreen from '@/src/components/DetailsScreen';
import PlansScreen from '@/src/components/PlansScreen';
import StatusScreen from '@/src/components/StatusScreen';
import Stepper from '@/src/components/Stepper';

export default function Home() {
  const [step, setStep] = useState<OnboardingStep>(OnboardingStep.AUTH);
  const [details, setDetails] = useState<OrganizationDetails | null>(null);

  const handleAuthSuccess = () => {
    setStep(OnboardingStep.DETAILS);
  };

  const handleDetailsSubmit = (data: OrganizationDetails) => {
    setDetails(data);
    setStep(OnboardingStep.STATUS);
  };

  const handleStatusProceed = () => {
    setStep(OnboardingStep.PLANS);
  };

  const handlePlanSelect = () => {
    // Final step complete
    console.log('Onboarding sequence completed');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-bg-grey relative overflow-hidden">
      {/* Decorative Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-primary-navy/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[50%] bg-primary-navy/[0.02] rounded-full blur-3xl" />
      </div>

      {/* Centered Desktop-Optimized Container */}
      <main className="w-full max-w-4xl mx-auto flex flex-col gap-8 relative z-10">
        
        {/* Progress Stepper - Top Mounted (Visible except in Auth for focus) */}
        {(step !== OnboardingStep.AUTH) && (
          <Stepper currentStep={step} />
        )}

        <div className="relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full flex justify-center"
            >
              {step === OnboardingStep.AUTH && (
                <AuthScreen onSuccess={handleAuthSuccess} />
              )}
              {step === OnboardingStep.DETAILS && (
                <DetailsScreen onSubmit={handleDetailsSubmit} />
              )}
              {step === OnboardingStep.STATUS && (
                <StatusScreen onProceed={handleStatusProceed} />
              )}
              {step === OnboardingStep.PLANS && (
                <PlansScreen onComplete={handlePlanSelect} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
