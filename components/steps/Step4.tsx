'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Typography,
  Button,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { Step4Data, step4Schema } from '@/lib/schemas/form';

interface Step4Props {
  onNext: (data: Step4Data) => void;
  onBack: () => void;
  onSaveDraft: (data: Step4Data) => void;
  initialData?: Step4Data;
}

export default function Step4({ onNext, onBack, onSaveDraft, initialData }: Step4Props) {
  const {
    handleSubmit,
    setValue,
    getValues,
    watch,
  } = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      reportFiles: initialData?.reportFiles || [],
      prescriptionFiles: initialData?.prescriptionFiles || [],
    },
  });

  const formData = watch();

  useEffect(() => {
    const timer = setTimeout(() => {
      onSaveDraft(formData);
    }, 1000);
    return () => clearTimeout(timer);
  }, [formData, onSaveDraft]);

  const addFile = (key: 'reportFiles' | 'prescriptionFiles', url: string, clearFn?: (v: string) => void) => {
    if (url.trim()) {
      const currentFiles = getValues(key) || [];
      setValue(key, [...currentFiles, url], { shouldValidate: true, shouldDirty: true });
      if (clearFn) clearFn('');
    }
  };

  const removeFile = (key: 'reportFiles' | 'prescriptionFiles', index: number) => {
    const currentFiles = getValues(key) || [];
    setValue(key, currentFiles.filter((_, i) => i !== index), { shouldValidate: true, shouldDirty: true });
  };

  const handleFileUpload = (key: 'reportFiles' | 'prescriptionFiles', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Mocking a URL for the file to satisfy the Zod schema
      const mockUrl = `https://mock-storage.com/${file.name.replace(/\s+/g, '_')}`;
      addFile(key, mockUrl);
    }
  };

  const onSubmit = (data: Step4Data) => {
    onNext(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">
        Upload Documents
      </Typography>
      <Typography variant="body2" sx={{ mb: 4 }}>
        Provide links to your medical records and prescriptions.
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={4}>
          <Grid size={12}>
            <Typography variant="subtitle2">Medical Reports</Typography>
            <Box sx={{ mb: 2 }}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<AddIcon />}
              >
                Attach Medical Report
                <input
                  type="file"
                  hidden
                  onChange={(e) => handleFileUpload('reportFiles', e)}
                />
              </Button>
            </Box>
            <List dense>
              {(formData.reportFiles || []).map((url, i) => (
                <ListItem key={`${url}-${i}`} divider secondaryAction={
                  <IconButton edge="end" onClick={() => removeFile('reportFiles', i)} aria-label="delete"><DeleteIcon /></IconButton>
                }>
                  <ListItemText primary={url} primaryTypographyProps={{ variant: 'body2', noWrap: true }} />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid size={12}>
            <Typography variant="subtitle2">Prescriptions</Typography>
            <Box sx={{ mb: 2 }}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<AddIcon />}
              >
                Attach Prescription
                <input
                  type="file"
                  hidden
                  onChange={(e) => handleFileUpload('prescriptionFiles', e)}
                />
              </Button>
            </Box>
            <List dense>
              {(formData.prescriptionFiles || []).map((url, i) => (
                <ListItem key={`${url}-${i}`} divider secondaryAction={
                  <IconButton edge="end" onClick={() => removeFile('prescriptionFiles', i)} aria-label="delete"><DeleteIcon /></IconButton>
                }>
                  <ListItemText primary={url} primaryTypographyProps={{ variant: 'body2', noWrap: true }} />
                </ListItem>
              ))}
            </List>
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
