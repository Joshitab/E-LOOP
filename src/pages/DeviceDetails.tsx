import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  Chip,
  Alert,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Stack,
} from '@mui/material';
import {
  ArrowBack,
  CheckCircle,
  Business,
  LocationOn,
  Build,
  Add,
  Save,
} from '@mui/icons-material';

interface DeviceFormData {
  brand: string;
  model: string;
  quantity: number;
  specialRequirements: string;
}

const DeviceDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { deviceName, companyName, companyLocation } = location.state || {};

  const [formData, setFormData] = useState<DeviceFormData>({
    brand: '',
    model: '',
    quantity: 1,
    specialRequirements: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');



  const handleInputChange = (field: keyof DeviceFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.brand.trim() || !formData.model.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    // Here you would typically save the data to your backend
    console.log('Device Details Submitted:', {
      deviceName,
      companyName,
      companyLocation,
      ...formData
    });

    setIsSubmitted(true);
    setError('');
  };

  const handleAddAnother = () => {
    setFormData({
      brand: '',
      model: '',
      quantity: 1,
      specialRequirements: '',
    });
    setIsSubmitted(false);
  };

  const handleBackToCategories = () => {
    navigate('/service-for-industry');
  };

  if (!deviceName) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          No device selected. Please go back and select a device.
        </Alert>
        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={handleBackToCategories}
        >
          Back to Device Categories
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={handleBackToCategories}
            sx={{ mb: 3 }}
          >
            Back to Categories
          </Button>
          
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#2563eb' }}>
            Device Details
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Please provide detailed information about your {deviceName}
          </Typography>

          {/* Company Info Card */}
          <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #f3e8ff 0%, #d1fae5 100%)' }}>
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Business sx={{ mr: 1, color: '#2563eb' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {companyName}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ mr: 1, color: '#64748b' }} />
                    <Typography variant="body2" color="text.secondary">
                      {companyLocation}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Build sx={{ mr: 1, color: '#10b981' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {deviceName}
                    </Typography>
                  </Box>
                  <Chip 
                    label="Industrial Service Request" 
                    color="primary" 
                    size="small"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>

        {/* Stepper */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Stepper activeStep={isSubmitted ? 1 : 0} alternativeLabel>
            <Step>
              <StepLabel>Device Information</StepLabel>
            </Step>
            <Step>
              <StepLabel>Request Submitted</StepLabel>
            </Step>
          </Stepper>
        </Paper>

        {/* Form */}
        {!isSubmitted ? (
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1e293b' }}>
              Device Specifications
            </Typography>
            
            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Brand *"
                    value={formData.brand}
                    onChange={(e) => handleInputChange('brand', e.target.value)}
                    required
                    placeholder="e.g., Dell, HP, Apple, Samsung"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                          borderWidth: '2px',
                        },
                      },
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Model *"
                    value={formData.model}
                    onChange={(e) => handleInputChange('model', e.target.value)}
                    required
                    placeholder="e.g., OptiPlex 7090, EliteBook 840"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                          borderWidth: '2px',
                        },
                      },
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Quantity"
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', parseInt(e.target.value) || 1)}
                    inputProps={{ min: 1, max: 1000 }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                          borderWidth: '2px',
                        },
                      },
                    }}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Special Requirements"
                    multiline
                    rows={4}
                    value={formData.specialRequirements}
                    onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                    placeholder="Any specific issues, requirements, or additional notes about your devices..."
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#2563eb',
                          borderWidth: '2px',
                        },
                      },
                    }}
                  />
                </Grid>
              </Grid>

              {error && (
                <Alert severity="error" sx={{ mt: 3 }}>
                  {error}
                </Alert>
              )}

              <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button
                  variant="outlined"
                  onClick={handleBackToCategories}
                  startIcon={<ArrowBack />}
                  sx={{ px: 4, py: 1.5 }}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  sx={{ 
                    px: 4, 
                    py: 1.5,
                    bgcolor: '#2563eb',
                    '&:hover': {
                      bgcolor: '#1d4ed8',
                    },
                  }}
                >
                  Submit Device Details
                </Button>
              </Box>
            </Box>
          </Paper>
        ) : (
          /* Success State */
          <Paper sx={{ p: 6, textAlign: 'center', background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)' }}>
            <CheckCircle sx={{ fontSize: 80, color: '#10b981', mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 2, color: '#065f46' }}>
              Device Details Submitted Successfully!
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#047857' }}>
              Thank you for providing the details for your {deviceName}. Our team will review your requirements and contact you within 24 hours with a personalized quote.
            </Typography>
            
            <Divider sx={{ my: 4 }} />
            
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
              Submitted Information:
            </Typography>
            <Stack spacing={2} sx={{ mb: 4, textAlign: 'left', maxWidth: 400, mx: 'auto' }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Device:</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{deviceName}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Brand & Model:</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{formData.brand} {formData.model}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Quantity:</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{formData.quantity} units</Typography>
              </Box>

            </Stack>
            
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                variant="outlined"
                onClick={handleAddAnother}
                startIcon={<Add />}
                sx={{ px: 4, py: 1.5 }}
              >
                Add Another Device
              </Button>
              <Button
                variant="contained"
                onClick={handleBackToCategories}
                sx={{ 
                  px: 4, 
                  py: 1.5,
                  bgcolor: '#2563eb',
                  '&:hover': {
                    bgcolor: '#1d4ed8',
                  },
                }}
              >
                Back to Categories
              </Button>
            </Stack>
          </Paper>
        )}

        {/* Contact Information */}
        <Paper sx={{ p: 4, background: 'linear-gradient(135deg, #2563eb 0%, #a21caf 100%)', color: 'white' }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
            Need Immediate Assistance?
          </Typography>
          <Typography variant="body1" sx={{ textAlign: 'center', mb: 3, opacity: 0.9 }}>
            Our enterprise team is ready to help you with bulk device processing and custom solutions.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Chip
              label="Call: +91 8897999674"
              sx={{ 
                bgcolor: 'rgba(255, 255, 255, 0.2)', 
                color: 'white',
                fontSize: '1rem',
                py: 2
              }}
            />
            <Chip
              label="Email: corporate@e-loop.com"
              sx={{ 
                bgcolor: 'rgba(255, 255, 255, 0.2)', 
                color: 'white',
                fontSize: '1rem',
                py: 2
              }}
            />
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default DeviceDetails;
