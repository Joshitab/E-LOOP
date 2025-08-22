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
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import RecyclingIcon from '@mui/icons-material/Recycling';

const steps = ['Select Items', 'Schedule Pickup', 'Confirmation'];

const itemTypes = [
  { value: 'smartphone', label: 'Smartphone' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'desktop', label: 'Desktop Computer' },
  { value: 'monitor', label: 'Monitor' },
  { value: 'printer', label: 'Printer' },
  { value: 'other', label: 'Other Electronics' },
];

const Recycle = () => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    items: [] as string[],
    itemCounts: {} as Record<string, number>,
    condition: '',
    pickupDate: '',
    pickupTime: '',
    address: '',
    specialInstructions: '',
    agreeToTerms: false,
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

  const handleItemChange = (item: string) => {
    setFormData(prev => {
      const newItems = prev.items.includes(item)
        ? prev.items.filter(i => i !== item)
        : [...prev.items, item];
      
      const newItemCounts = { ...prev.itemCounts };
      if (!newItems.includes(item)) {
        delete newItemCounts[item];
      } else if (!newItemCounts[item]) {
        newItemCounts[item] = 1;
      }

      return {
        ...prev,
        items: newItems,
        itemCounts: newItemCounts,
      };
    });
  };

  const handleCountChange = (item: string, count: number) => {
    setFormData(prev => ({
      ...prev,
      itemCounts: {
        ...prev.itemCounts,
        [item]: count,
      },
    }));
  };

  const handleNext = () => {
    if (activeStep === 0 && formData.items.length === 0) {
      setError('Please select at least one item to recycle');
      return;
    }
    if (activeStep === 1 && (!formData.pickupDate || !formData.pickupTime || !formData.address)) {
      setError('Please fill in all required fields');
      return;
    }
    if (activeStep === 2 && !formData.agreeToTerms) {
      setError('Please agree to the terms and conditions');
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
          serviceType: 'recycle',
          deviceType: '',
          brand: '',
          model: '',
          condition: formData.condition,
          issues: '',
          pickupDate: formData.pickupDate,
          pickupTime: formData.pickupTime,
          address: formData.address,
          specialInstructions: formData.specialInstructions,
          itemDetails: formData.itemCounts,
          userId: user?.id || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      const result = await response.json();
      console.log('Recycling request submitted:', result);
      alert('Recycling request submitted successfully!');
      
      // Reset form
      setFormData({
        items: [],
        itemCounts: {},
        condition: '',
        pickupDate: '',
        pickupTime: '',
        address: '',
        specialInstructions: '',
        agreeToTerms: false,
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
              <Typography variant="h6" gutterBottom>
                Select Items to Recycle
              </Typography>
              {itemTypes.map((item) => (
                <Box key={item.value} sx={{ mb: 2 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.items.includes(item.value)}
                        onChange={() => handleItemChange(item.value)}
                      />
                    }
                    label={item.label}
                  />
                  {formData.items.includes(item.value) && (
                    <TextField
                      type="number"
                      size="small"
                      value={formData.itemCounts[item.value] || 1}
                      onChange={(e) => handleCountChange(item.value, parseInt(e.target.value) || 1)}
                      inputProps={{ min: 1 }}
                      sx={{ ml: 4, width: 100 }}
                    />
                  )}
                </Box>
              ))}
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Condition of Items"
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                multiline
                rows={2}
                placeholder="Please describe the condition of your items..."
              />
            </Grid>
          </Grid>
        );

      case 1:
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
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Special Instructions"
                name="specialInstructions"
                value={formData.specialInstructions}
                onChange={handleInputChange}
                multiline
                rows={2}
                placeholder="Any special instructions for pickup..."
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Review Your Request
              </Typography>
              <Typography variant="body1" paragraph>
                Items to Recycle:
              </Typography>
              <ul>
                {formData.items.map((item) => (
                  <li key={item}>
                    {itemTypes.find(t => t.value === item)?.label} - Quantity: {formData.itemCounts[item]}
                  </li>
                ))}
              </ul>
              <Typography variant="body1" paragraph>
                Pickup Details:
              </Typography>
              <Typography variant="body2" paragraph>
                Date: {formData.pickupDate}
              </Typography>
              <Typography variant="body2" paragraph>
                Time: {formData.pickupTime}
              </Typography>
              <Typography variant="body2" paragraph>
                Address: {formData.address}
              </Typography>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.agreeToTerms}
                    onChange={(e) => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
                  />
                }
                label="I agree to the terms and conditions of recycling"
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
        backgroundImage: `linear-gradient(rgba(20,30,40,0.7), rgba(20,30,40,0.7)), url('/images/recycle-factory.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
        p: { xs: 2, md: 4 },
      }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <RecyclingIcon sx={{ fontSize: 64, color: 'white', mb: 1, textShadow: '0 2px 16px rgba(0,0,0,0.5)' }} />
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: 'white', zIndex: 1, textAlign: 'center', width: '100%', fontWeight: 700, textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
            Recycle Your Electronics
          </Typography>
        </Box>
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

export default Recycle; 