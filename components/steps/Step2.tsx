'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Typography,
  FormControlLabel,
  Checkbox,
  Button,
  Grid,
} from '@mui/material';
import { Step2Data, step2Schema, EXISTING_CONDITIONS } from '@/lib/schemas/form';

interface Step2Props {
  onNext: (data: Step2Data) => void;
  onBack: () => void;
  onSaveDraft: (data: Step2Data) => void;
  initialData?: Step2Data;
}

export default function Step2({ onNext, onBack, onSaveDraft, initialData }: Step2Props) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      symptoms: initialData?.symptoms || '',
      existingConditions: initialData?.existingConditions || [],
      allergies: initialData?.allergies || '',
      currentMedications: initialData?.currentMedications || '',
    },
  });

  const formData = watch();

  useEffect(() => {
    const timer = setTimeout(() => {
      onSaveDraft(formData);
    }, 1000);
    return () => clearTimeout(timer);
  }, [formData, onSaveDraft]);

  const onSubmit = (data: Step2Data) => {
    onNext(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">
        Medical Information
      </Typography>
      <Typography variant="body2" sx={{ mb: 4 }}>
        Tell us about your symptoms and medical history.
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          {/* ... existing fields ... */}
          <Grid size={12}>
            <TextField
              {...register('symptoms')}
              label="Describe Your Symptoms"
              fullWidth
              multiline
              rows={3}
              error={!!errors.symptoms}
              helperText={errors.symptoms?.message}
              placeholder="What are you experiencing?"
            />
          </Grid>

          <Grid size={12}>
            <Typography variant="subtitle2">
              Existing Medical Conditions
            </Typography>
            <Controller
              name="existingConditions"
              control={control}
              render={({ field }) => (
                <Grid container spacing={1}>
                  {EXISTING_CONDITIONS.map((condition) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={condition.id}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={field.value.includes(condition.id)}
                            onChange={() => {
                              const newValue = field.value.includes(condition.id)
                                ? field.value.filter((id) => id !== condition.id)
                                : [...field.value, condition.id];
                              field.onChange(newValue);
                            }}
                          />
                        }
                        label={<Typography variant="body2">{condition.label}</Typography>}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('allergies')}
              label="Allergies"
              fullWidth
              multiline
              rows={2}
              placeholder="Any known allergies?"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('currentMedications')}
              label="Current Medications"
              fullWidth
              multiline
              rows={2}
              placeholder="List current medications..."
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
            >
              Next Step
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
