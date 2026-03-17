'use client';

import { useState, useEffect, useCallback } from 'react';
import { Box, Container, LinearProgress, Paper, Typography } from '@mui/material';
import Step1 from '@/components/steps/Step1';
import Step2 from '@/components/steps/Step2';
import Step3 from '@/components/steps/Step3';
import Step4 from '@/components/steps/Step4';
import Step5 from '@/components/steps/Step5';
import { FormData } from '@/lib/schemas/form';
import { formStore } from '@/lib/store/formStore';
import { useRouter } from 'next/navigation';

export default function FormContainer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  const totalSteps = 5;

  // Load draft on mount
  useEffect(() => {
    const draft = formStore.getDraft();
    if (draft) {
      setFormData(draft);
    }
    setIsLoaded(true);
  }, []);

  const handleStepSubmit = useCallback((stepKey: keyof FormData, data: any) => {
    setFormData(prev => {
      const updatedData = { ...prev, [stepKey]: data };
      formStore.saveDraft(updatedData);
      return updatedData;
    });
    
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      router.push('/form-workflow/review');
    }
  }, [currentStep, router, totalSteps]);

  const handleSaveDraft = useCallback((stepKey: keyof FormData, data: any) => {
    // Only update localStorage, do NOT update parent state to avoid infinite re-render loops
    const currentDraft = formStore.getDraft() || {};
    const updatedDraft = { ...currentDraft, [stepKey]: data };
    formStore.saveDraft(updatedDraft);
  }, []);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step1 onNext={(data) => handleStepSubmit('step1', data)} onSaveDraft={(data) => handleSaveDraft('step1', data)} initialData={formData.step1} />;
      case 1:
        return <Step2 onNext={(data) => handleStepSubmit('step2', data)} onBack={handleBack} onSaveDraft={(data) => handleSaveDraft('step2', data)} initialData={formData.step2} />;
      case 2:
        return <Step3 onNext={(data) => handleStepSubmit('step3', data)} onBack={handleBack} onSaveDraft={(data) => handleSaveDraft('step3', data)} initialData={formData.step3} />;
      case 3:
        return <Step4 onNext={(data) => handleStepSubmit('step4', data)} onBack={handleBack} onSaveDraft={(data) => handleSaveDraft('step4', data)} initialData={formData.step4} />;
      case 4:
        return <Step5 onNext={(data) => handleStepSubmit('step5', data)} onBack={handleBack} onSaveDraft={(data) => handleSaveDraft('step5', data)} initialData={formData.step5} />;
      default:
        return null;
    }
  };

  if (!isLoaded) return null;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa', pb: 8 }}>
      {/* Progress Header */}
      <Box sx={{ bgcolor: '#fff', borderBottom: '1px solid #e0e0e0', position: 'sticky', top: 0, zIndex: 10 }}>
        <Container maxWidth="md">
          <Box sx={{ py: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="subtitle2" sx={{ color: '#666', fontWeight: 'bold' }}>
                STEP {currentStep + 1} OF {totalSteps}
              </Typography>
              <Typography variant="subtitle2" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
                {Math.round(progressPercentage)}% Complete
              </Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={progressPercentage}
              sx={{ height: 8, borderRadius: 4, bgcolor: '#e0e0e0', '& .MuiLinearProgress-bar': { borderRadius: 4 } }}
            />
          </Box>
        </Container>
      </Box>

      {/* Form Content */}
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
          {renderStep()}
        </Paper>
      </Container>
    </Box>
  );
}
