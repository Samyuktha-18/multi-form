import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h1" component="h1">
            Patient Request Form
          </Typography>
          
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 6 }}>
            Submit your appointment, lab test, or grievance request
          </Typography>

          <Link href="/form-workflow" style={{ textDecoration: 'none' }}>
            <Button 
              variant="contained" 
              size="large"
              sx={{ px: 6 }}
            >
              Start Request
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
