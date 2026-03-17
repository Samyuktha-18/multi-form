'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Typography,
  MenuItem,
  Button,
  Grid,
} from '@mui/material';
import { Step1Data, step1Schema } from '@/lib/schemas/form';

interface Step1Props {
  onNext: (data: Step1Data) => void;
  onSaveDraft: (data: Step1Data) => void;
  initialData?: Step1Data;
}

export default function Step1({ onNext, onSaveDraft, initialData }: Step1Props) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      fullName: initialData?.fullName || '',
      age: initialData?.age || '',
      gender: initialData?.gender || 'male',
      phoneNumber: initialData?.phoneNumber || '',
      email: initialData?.email || '',
    },
  });

  const formData = watch();

  useEffect(() => {
    const timer = setTimeout(() => {
      onSaveDraft(formData);
    }, 1000);
    return () => clearTimeout(timer);
  }, [formData, onSaveDraft]);

  const onSubmit = (data: Step1Data) => {
    onNext(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">
        Patient Details
      </Typography>
      <Typography variant="body2" sx={{ mb: 4 }}>
        Please provide your basic information to get started.
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          {/* ... existing fields ... */}
          <Grid size={12}>
            <TextField
              {...register('fullName')}
              label="Full Name"
              fullWidth
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
              placeholder="e.g. John Doe"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              {...register('age')}
              label="Age"
              type="number"
              fullWidth
              error={!!errors.age}
              helperText={errors.age?.message}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              {...register('gender')}
              select
              label="Gender"
              fullWidth
              error={!!errors.gender}
              helperText={errors.gender?.message}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('phoneNumber')}
              label="Phone Number"
              fullWidth
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber?.message}
              placeholder="10-digit number"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              {...register('email')}
              label="Email Address"
              type="email"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
              placeholder="your@email.com"
            />
          </Grid>

          <Grid size={12} sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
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
