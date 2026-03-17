'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Typography,
  MenuItem,
  Button,
  Grid,
} from '@mui/material';
import { Step3Data, step3Schema } from '@/lib/schemas/form';

interface Step3Props {
  onNext: (data: Step3Data) => void;
  onBack: () => void;
  onSaveDraft: (data: Step3Data) => void;
  initialData?: Step3Data;
}

const DOCTORS = [
  'Dr. Rajesh Kumar',
  'Dr. Priya Sharma',
  'Dr. Amit Patel',
  'Dr. Neha Singh',
  'Dr. Vikram Desai',
  'No Preference',
];

export default function Step3({ onNext, onBack, onSaveDraft, initialData }: Step3Props) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      requestType: initialData?.requestType || 'appointment',
      preferredDate: initialData?.preferredDate || '',
      preferredDoctor: initialData?.preferredDoctor || '',
      additionalNotes: initialData?.additionalNotes || '',
    },
  });

  const formData = watch();

  useEffect(() => {
    const timer = setTimeout(() => {
      onSaveDraft(formData);
    }, 1000);
    return () => clearTimeout(timer);
  }, [formData, onSaveDraft]);

  const onSubmit = (data: Step3Data) => {
    onNext(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">
        Request Details
      </Typography>
      <Typography variant="body2" sx={{ mb: 4 }}>
        Please specify your preferred appointment details.
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          {/* ... existing fields ... */}
          <Grid size={12}>
            <Controller
              name="requestType"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Type of Request"
                  fullWidth
                  error={!!errors.requestType}
                  helperText={errors.requestType?.message}
                >
                  <MenuItem value="appointment">Medical Appointment</MenuItem>
                  <MenuItem value="lab_test">Lab Test Request</MenuItem>
                  <MenuItem value="complaint">Complaint / Grievance</MenuItem>
                </TextField>
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('preferredDate')}
              label="Preferred Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={!!errors.preferredDate}
              helperText={errors.preferredDate?.message}
            />
          </Grid>

          <Grid size={12}>
            <Controller
              name="preferredDoctor"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Preferred Doctor (Optional)"
                  fullWidth
                >
                  {DOCTORS.map((doctor) => (
                    <MenuItem key={doctor} value={doctor}>
                      {doctor}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('additionalNotes')}
              label="Additional Notes"
              fullWidth
              multiline
              rows={2}
              placeholder="Any additional details..."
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
