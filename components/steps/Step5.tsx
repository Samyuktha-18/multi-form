'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
  Button,
  Grid,
  Paper,
} from '@mui/material';
import { Step5Data, step5Schema } from '@/lib/schemas/form';

interface Step5Props {
  onNext: (data: Step5Data) => void;
  onBack: () => void;
  onSaveDraft: (data: Step5Data) => void;
  initialData?: Step5Data;
}

export default function Step5({ onNext, onBack, onSaveDraft, initialData }: Step5Props) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step5Data>({
    resolver: zodResolver(step5Schema),
    defaultValues: {
      agreeToTerms: initialData?.agreeToTerms || false,
      consentToContact: initialData?.consentToContact || false,
    },
  });

  const formData = watch();

  useEffect(() => {
    onSaveDraft(formData);
  }, [formData, onSaveDraft]);

  const onSubmit = (data: Step5Data) => {
    onNext(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">
        Terms & Consent
      </Typography>
      <Typography variant="body2" sx={{ mb: 4 }}>
        Please review the terms and provide your consent.
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <Typography variant="subtitle2">Terms & Conditions</Typography>
            <Paper 
              variant="outlined" 
              sx={{ 
                p: 2, 
                maxHeight: 200, 
                overflow: 'auto', 
                bgcolor: '#f9f9f9',
                fontSize: '0.8rem',
                color: '#555' 
              }}
            >
              <Typography variant="body2" paragraph>
                1. Data Privacy: Your personal and medical information will be kept confidential and used only for healthcare purposes.
              </Typography>
              <Typography variant="body2" paragraph>
                2. Accuracy: I confirm that all information provided in this form is accurate and complete to the best of my knowledge.
              </Typography>
              <Typography variant="body2" paragraph>
                3. Consent for Treatment: I consent to medical examination, diagnostic tests, and treatment recommendations.
              </Typography>
              <Typography variant="body2">
                4. Liability: The hospital/clinic is not responsible for incomplete or inaccurate information provided by the patient.
              </Typography>
            </Paper>
          </Grid>

          <Grid size={12}>
            <Controller
              name="agreeToTerms"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label="I agree to the terms and conditions"
                />
              )}
            />
            {errors.agreeToTerms && (
              <Typography variant="caption" color="error" sx={{ display: 'block', ml: 4 }}>
                {errors.agreeToTerms.message}
              </Typography>
            )}
          </Grid>

          <Grid size={12}>
            <Controller
              name="consentToContact"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label="I consent to be contacted via phone/email regarding my request"
                />
              )}
            />
          </Grid>

          <Grid size={12} sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
            <Button
              onClick={onBack}
              variant="outlined"
              size="large"
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="contained"
              size="large"
              color="success"
            >
              Submit Request
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
