'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Divider,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Grid,
  Chip,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { FormData, EXISTING_CONDITIONS } from '@/lib/schemas/form';
import { formStore } from '@/lib/store/formStore';
import { submitForm } from '@/lib/actions/submitForm';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EditIcon from '@mui/icons-material/Edit';
import SendIcon from '@mui/icons-material/Send';

export default function ReviewPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<Partial<FormData> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submissionId, setSubmissionId] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  useEffect(() => {
    const draft = formStore.getDraft();
    if (!draft || !draft.step1 || !draft.step2 || !draft.step3) {
      router.push('/form-workflow');
    } else {
      setFormData(draft);
    }
    setIsLoading(false);
  }, [router]);

  const handleSubmit = async () => {
    if (!formData || !formData.step1 || !formData.step2 || !formData.step3) {
      setSubmitStatus('error');
      setErrorMessage('Form data is incomplete');
      return;
    }

    setIsSubmitting(true);
    try {
      // Step 4 and 5 are handled as empty arrays/false if missing in draft, 
      // but in our refactored version they should be present if user reached step 5
      const finalData: FormData = {
        step1: formData.step1!,
        step2: formData.step2!,
        step3: formData.step3!,
        step4: formData.step4 || { reportFiles: [], prescriptionFiles: [] },
        step5: formData.step5 || { agreeToTerms: true, consentToContact: false },
      };

      const result = await submitForm(finalData);

      if (result.success) {
        setSubmitStatus('success');
        setSubmissionId(result.submissionId || '');
        formStore.clearDraft();
        setShowConfirmDialog(false);
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.message || 'Submission failed');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (submitStatus === 'success') {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Paper elevation={0} sx={{ p: 5, textAlign: 'center', border: '1px solid #e0e0e0', borderRadius: 4 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>Submission Sent!</Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            Your healthcare request has been received and is being processed.
          </Typography>
          
          <Alert severity="success" sx={{ mb: 4, borderRadius: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Submission Reference:</Typography>
            <Typography variant="h6" sx={{ letterSpacing: 1, fontWeight: 'bold' }}>{submissionId}</Typography>
          </Alert>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button variant="contained" size="large" onClick={() => router.push('/')}>Go to Homepage</Button>
            <Button variant="text" onClick={() => router.push('/form-workflow')}>Submit Another Request</Button>
          </Box>
        </Paper>
      </Container>
    );
  }

  if (!formData) return null;

  return (
    <Box sx={{ py: 6, bgcolor: '#f5f7fa', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, color: '#1a202c' }}>
          Review Your Request
        </Typography>
        <Typography variant="body1" sx={{ color: '#718096', mb: 5 }}>
          Please double-check all information before final submission.
        </Typography>

        {submitStatus === 'error' && (
          <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>{errorMessage}</Alert>
        )}

        <Grid container spacing={3}>
          {/* Section 1: Personal */}
          <Grid size={12}>
            <ReviewSection title="Patient Details" onEdit={() => router.push('/form-workflow')}>
              <Grid container spacing={2}>
                <ReviewItem label="Full Name" value={formData.step1?.fullName} size={{ xs: 12, sm: 6 }} />
                <ReviewItem label="Age" value={formData.step1?.age} size={{ xs: 6, sm: 3 }} />
                <ReviewItem label="Gender" value={formData.step1?.gender} size={{ xs: 6, sm: 3 }} />
                <ReviewItem label="Email" value={formData.step1?.email} size={{ xs: 12, sm: 6 }} />
                <ReviewItem label="Phone" value={formData.step1?.phoneNumber} size={{ xs: 12, sm: 6 }} />
              </Grid>
            </ReviewSection>
          </Grid>

          {/* Section 2: Medical */}
          <Grid size={12}>
            <ReviewSection title="Medical Information" onEdit={() => router.push('/form-workflow')}>
              <Grid container spacing={2}>
                <ReviewItem label="Symptoms" value={formData.step2?.symptoms} size={12} multiline />
                <Grid size={12}>
                  <Typography variant="caption" sx={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    Existing Conditions
                  </Typography>
                  <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {formData.step2?.existingConditions?.length ? (
                      formData.step2.existingConditions.map(id => (
                        <Chip 
                          key={id} 
                          label={EXISTING_CONDITIONS.find(c => c.id === id)?.label || id} 
                          size="small" 
                          sx={{ bgcolor: '#ebf8ff', color: '#2b6cb0', fontWeight: '500' }} 
                        />
                      ))
                    ) : (
                      <Typography variant="body2" color="text.disabled">None reported</Typography>
                    )}
                  </Box>
                </Grid>
                <ReviewItem label="Allergies" value={formData.step2?.allergies} size={{ xs: 12, sm: 6 }} />
                <ReviewItem label="Current Medications" value={formData.step2?.currentMedications} size={{ xs: 12, sm: 6 }} />
              </Grid>
            </ReviewSection>
          </Grid>

          {/* Section 3: Appointment */}
          <Grid size={12}>
            <ReviewSection title="Request Details" onEdit={() => router.push('/form-workflow')}>
              <Grid container spacing={2}>
                <ReviewItem label="Type" value={formData.step3?.requestType} size={{ xs: 12, sm: 4 }} />
                <ReviewItem label="Preferred Date" value={formData.step3?.preferredDate} size={{ xs: 12, sm: 4 }} />
                <ReviewItem label="Preferred Doctor" value={formData.step3?.preferredDoctor} size={{ xs: 12, sm: 4 }} />
                <ReviewItem label="Additional Notes" value={formData.step3?.additionalNotes} size={12} multiline />
              </Grid>
            </ReviewSection>
          </Grid>

          {/* Section 4: Documents */}
          <Grid size={12}>
            <ReviewSection title="Attached Documents" onEdit={() => router.push('/form-workflow')}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" sx={{ color: '#a0aec0', fontWeight: 'bold' }}>MEDICAL REPORTS</Typography>
                  <Box sx={{ mt: 0.5 }}>
                    {formData.step4?.reportFiles?.length ? (
                      formData.step4.reportFiles.map((url, i) => (
                        <Typography key={i} variant="body2" noWrap sx={{ color: '#4a5568' }}>📎 {url}</Typography>
                      ))
                    ) : <Typography variant="body2" color="text.disabled">No reports attached</Typography>}
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" sx={{ color: '#a0aec0', fontWeight: 'bold' }}>PRESCRIPTIONS</Typography>
                  <Box sx={{ mt: 0.5 }}>
                    {formData.step4?.prescriptionFiles?.length ? (
                      formData.step4.prescriptionFiles.map((url, i) => (
                        <Typography key={i} variant="body2" noWrap sx={{ color: '#4a5568' }}>📜 {url}</Typography>
                      ))
                    ) : <Typography variant="body2" color="text.disabled">No prescriptions attached</Typography>}
                  </Box>
                </Grid>
              </Grid>
            </ReviewSection>
          </Grid>
        </Grid>

        <Box sx={{ mt: 6, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button 
            variant="outlined" 
            size="large" 
            startIcon={<EditIcon />}
            onClick={() => router.push('/form-workflow')}
            disabled={isSubmitting}
            sx={{ borderRadius: 2, px: 4 }}
          >
            Back to Form
          </Button>
          <Button 
            variant="contained" 
            size="large" 
            color="success"
            endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            onClick={() => setShowConfirmDialog(true)}
            disabled={isSubmitting}
            sx={{ borderRadius: 2, px: 4, fontWeight: 'bold' }}
          >
            Submit Final Request
          </Button>
        </Box>

        <Dialog open={showConfirmDialog} onClose={() => setShowConfirmDialog(false)} PaperProps={{ sx: { borderRadius: 3 } }}>
          <DialogTitle sx={{ fontWeight: 'bold' }}>Confirm Submission</DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ color: '#4a5568', mt: 1 }}>
              Are you sure you want to submit? You won't be able to edit your responses after this.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setShowConfirmDialog(false)} sx={{ color: '#718096' }}>Review Again</Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained" 
              color="success" 
              disabled={isSubmitting}
              sx={{ borderRadius: 2, px: 3 }}
            >
              {isSubmitting ? 'Submitting...' : 'Yes, Submit Now'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

function ReviewSection({ title, children, onEdit }: { title: string; children: React.ReactNode; onEdit: () => void }) {
  return (
    <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: '700', color: '#2d3748', fontSize: '1.1rem' }}>
          {title}
        </Typography>
        <Button size="small" startIcon={<EditIcon />} onClick={onEdit} sx={{ color: '#3182ce' }}>Edit</Button>
      </Box>
      <Divider sx={{ mb: 2 }} />
      {children}
    </Paper>
  );
}

interface ReviewItemProps {
  label: string;
  value?: string | number;
  size?: any;
  multiline?: boolean;
}

function ReviewItem({ label, value, size, multiline }: ReviewItemProps) {
  return (
    <Grid size={size}>
      <Typography variant="caption" sx={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ 
        fontWeight: '500', 
        color: '#2d3748', 
        mt: 0.5, 
        whiteSpace: multiline ? 'pre-wrap' : 'normal',
        fontSize: '0.95rem'
      }}>
        {value || <Typography component="span" variant="body2" sx={{ color: '#cbd5e0', fontStyle: 'italic' }}>Not provided</Typography>}
      </Typography>
    </Grid>
  );
}
