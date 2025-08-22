import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Alert,
  SelectChangeEvent,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';

const steps = ['Select Device', 'Device Details', 'Schedule Pickup'];

const deviceTypes = [
  { value: 'smartphone', label: 'Smartphone' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'desktop', label: 'Desktop Computer' },
  { value: 'other', label: 'Other Device' },
];

const Refurbish = () => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    deviceType: '',
    brand: '',
    model: '',
    condition: '',
    issues: '',
    pickupDate: '',
    pickupTime: '',
    address: '',
  });
  const [error, setError] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name as string]: value,
    }));
  };

  const handleNext = () => {
    if (activeStep === 0 && !formData.deviceType) {
      setError('Please select a device type');
      return;
    }
    if (activeStep === 1 && (!formData.brand || !formData.model)) {
      setError('Please fill in all required fields');
      return;
    }
    if (activeStep === 2 && (!formData.pickupDate || !formData.pickupTime || !formData.address)) {
      setError('Please fill in all required fields');
      return;
    }
    setError('');
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:4000/api/service-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          serviceType: 'refurbish',
          deviceType: formData.deviceType,
          brand: formData.brand,
          model: formData.model,
          condition: formData.condition,
          issues: formData.issues,
          pickupDate: formData.pickupDate,
          pickupTime: formData.pickupTime,
          address: formData.address,
          specialInstructions: '',
          itemDetails: {},
          userId: user?.id || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      const result = await response.json();
      console.log('Refurbishment request submitted:', result);
      alert('Refurbishment request submitted successfully!');
      
      // Reset form
      setFormData({
        deviceType: '',
        brand: '',
        model: '',
        condition: '',
        issues: '',
        pickupDate: '',
        pickupTime: '',
        address: '',
      });
      setActiveStep(0);
    } catch (err) {
      setError('Failed to submit request. Please try again.');
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Device Type</InputLabel>
                <Select
                  name="deviceType"
                  value={formData.deviceType}
                  onChange={handleInputChange}
                  label="Device Type"
                >
                  {deviceTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Brand"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Model"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Current Condition"
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                multiline
                rows={2}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Issues/Problems"
                name="issues"
                value={formData.issues}
                onChange={handleInputChange}
                multiline
                rows={3}
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Preferred Pickup Date"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="time"
                label="Preferred Pickup Time"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Pickup Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                multiline
                rows={3}
                required
              />
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      <Box sx={{
        width: '100%',
        minHeight: 220,
        mb: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: `linear-gradient(rgba(20,30,40,0.7), rgba(20,30,40,0.7)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
        p: { xs: 2, md: 4 },
      }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ color: 'white', zIndex: 1, textAlign: 'center', width: '100%', fontWeight: 700, textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
          Refurbish Your Electronics
        </Typography>
      </Box>
      <Paper sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          {renderStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
            {activeStep !== 0 && (
              <Button onClick={handleBack} sx={{ mr: 1 }}>
                Back
              </Button>
            )}
            {activeStep === steps.length - 1 ? (
              <Button
                type="submit"
                variant="contained"
                color="primary"
              >
                Submit Request
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default Refurbish; 