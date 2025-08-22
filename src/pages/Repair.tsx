import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Alert,
  SelectChangeEvent,
  Chip,
  Stack,
  Card,
  CardContent,
  Container,
  MenuItem,
  Rating,
} from '@mui/material';
import {
  Build,
  PhoneAndroid,
  Laptop,
  Tablet,
  Computer,
  DevicesOther,
  Schedule,
  LocationOn,
  CheckCircle,
  ArrowForward,
  Phone,
  Email,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const steps = ['Service Type', 'Select Device', 'Select Store Owner', 'Issue Details', 'Schedule Service'];

const serviceTypes = [
  { 
    value: 'shops', 
    label: 'Shops', 
    icon: <Build />,
    description: 'Bulk device service (5+ devices)',
    subtitle: 'Perfect for businesses, repair shops, and bulk orders'
  },
  { 
    value: 'home', 
    label: 'Home', 
    icon: <LocationOn />,
    description: 'Individual to multiple device service (1-4 devices)',
    subtitle: 'Ideal for residential customers and small orders'
  },
];

const deviceTypes = [
  { value: 'smartphone', label: 'Smartphone', icon: <PhoneAndroid /> },
  { value: 'laptop', label: 'Laptop', icon: <Laptop /> },
  { value: 'tablet', label: 'Tablet', icon: <Tablet /> },
  { value: 'desktop', label: 'Desktop Computer', icon: <Computer /> },
  { value: 'tv', label: 'TV & Monitors', icon: <DevicesOther /> },
  { value: 'appliances', label: 'Home Appliances', icon: <DevicesOther /> },
  { value: 'gaming', label: 'Gaming Consoles', icon: <DevicesOther /> },
  { value: 'other', label: 'Other Electrical Goods', icon: <DevicesOther /> },
];

const repairTypes = [
  { value: 'screen', label: 'Screen Repair', price: '$50-150' },
  { value: 'battery', label: 'Battery Replacement', price: '$30-80' },
  { value: 'software', label: 'Software Issues', price: '$25-75' },
  { value: 'hardware', label: 'Hardware Issues', price: '$40-200' },
  { value: 'other', label: 'Other Issues', price: 'Varies' },
];

const storeOwners = [
  {
    id: '1',
    name: 'Karthikeya',
    phone: '+91 98765 43210',
    email: 'karthikeya@eloop.com',
    rating: 4.8,
    totalDevicesRepaired: 1247,
    specialization: ['iPhone Repair', 'MacBook Repair', 'iPad Repair'],
    isOnline: true,
    avatar: '/images/karthikeya.jpg',
  },
  {
    id: '2',
    name: 'Lokesh',
    phone: '+91 98765 43211',
    email: 'lokesh@eloop.com',
    rating: 4.6,
    totalDevicesRepaired: 892,
    specialization: ['Android Repair', 'Laptop Repair', 'Gaming Console Repair'],
    isOnline: true,
    avatar: '/images/lokesh.jpg',
  },
  {
    id: '3',
    name: 'Rajesh',
    phone: '+91 98765 43212',
    email: 'rajesh@eloop.com',
    rating: 4.7,
    totalDevicesRepaired: 1056,
    specialization: ['Smartphone Repair', 'Tablet Repair', 'Smartwatch Repair'],
    isOnline: false,
    avatar: '/images/rajesh.jpg',
  },
];

const benefits = [
  {
    icon: <CheckCircle sx={{ color: '#2e7d32' }} />,
    title: 'Expert Technicians',
    description: 'Certified professionals with years of experience',
  },
  {
    icon: <CheckCircle sx={{ color: '#2e7d32' }} />,
    title: 'Warranty Included',
    description: '90-day warranty on all repairs',
  },
  {
    icon: <CheckCircle sx={{ color: '#2e7d32' }} />,
    title: 'Fast Turnaround',
    description: 'Most repairs completed within 24-48 hours',
  },
  {
    icon: <CheckCircle sx={{ color: '#2e7d32' }} />,
    title: 'Quality Parts',
    description: 'Genuine and high-quality replacement parts',
  },
];

const Repair = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    serviceType: '',
    deviceType: '',
    selectedStoreOwner: '',
    brand: '',
    model: '',
    repairType: '',
    issueDescription: '',
    serviceDate: '',
    serviceTime: '',
    preferredStore: '',
  });
  const [storeItems, setStoreItems] = useState<Array<{
    id: string;
    deviceType: string;
    brand: string;
    model: string;
    quantity: number;
    issue: string;
  }>>([]);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name as string]: value,
    }));
  };

  const addStoreItem = () => {
    const newItem = {
      id: Date.now().toString(),
      deviceType: '',
      brand: '',
      model: '',
      quantity: 1,
      issue: '',
    };
    setStoreItems(prev => [...prev, newItem]);
  };

  const removeStoreItem = (id: string) => {
    setStoreItems(prev => prev.filter(item => item.id !== id));
  };

  const updateStoreItem = (id: string, field: string, value: string | number) => {
    setStoreItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // Initialize store items when service type changes
  React.useEffect(() => {
    if (formData.serviceType === 'shops' && storeItems.length === 0) {
      addStoreItem();
    }
  }, [formData.serviceType]);

  const handleNext = () => {
    if (activeStep === 0 && !formData.serviceType) {
      setError('Please select a service type');
      return;
    }
    if (activeStep === 1) {
      if (formData.serviceType === 'shops') {
        const totalQuantity = storeItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
        if (totalQuantity < 5) {
          setError(`For bulk service, total quantity must be at least 5. Current total: ${totalQuantity}`);
          return;
        }
        // Check if all items have required fields
        const incompleteItems = storeItems.filter(item => !item.deviceType || !item.brand || !item.model || !item.issue);
        if (incompleteItems.length > 0) {
          setError('Please complete all item details before proceeding');
          return;
        }
      } else {
        if (!formData.deviceType) {
          setError('Please select a device type');
          return;
        }
      }
    }
    if (activeStep === 2 && !formData.selectedStoreOwner) {
      setError('Please select a store owner');
      return;
    }
    if (activeStep === 3 && (!formData.repairType || !formData.issueDescription)) {
      setError('Please fill in all required fields');
      return;
    }
    if (activeStep === 4 && (!formData.serviceDate || !formData.serviceTime || !formData.preferredStore)) {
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
          serviceType: 'repair',
          deviceType: formData.serviceType === 'shops' ? undefined : formData.deviceType,
          brand: formData.serviceType === 'shops' ? undefined : formData.brand,
          model: formData.serviceType === 'shops' ? undefined : formData.model,
          condition: formData.serviceType === 'shops' ? undefined : formData.issueDescription,
          issues: formData.serviceType === 'shops' ? undefined : formData.issueDescription,
          pickupDate: formData.serviceDate,
          pickupTime: formData.serviceTime,
          address: formData.preferredStore || 'Store pickup',
          specialInstructions: formData.serviceType === 'shops' ? 'Bulk repair service' : '',
          itemDetails: formData.serviceType === 'shops' ? storeItems : {},
          userId: user?.id || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      const result = await response.json();
      console.log('Repair request submitted:', result);
      alert('Repair request submitted successfully!');
      
      // Reset form
      setFormData({
        serviceType: '',
        deviceType: '',
        selectedStoreOwner: '',
        brand: '',
        model: '',
        repairType: '',
        issueDescription: '',
        serviceDate: '',
        serviceTime: '',
        preferredStore: '',
      });
      setStoreItems([]);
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
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                What type of service do you need?
              </Typography>
              <Grid container spacing={3}>
                {serviceTypes.map((type) => (
                  <Grid item xs={12} md={6} key={type.value}>
                    <Paper
                      onClick={() => setFormData(prev => ({ ...prev, serviceType: type.value }))}
                      sx={{
                        p: 4,
                        cursor: 'pointer',
                        border: formData.serviceType === type.value ? '3px solid #2563eb' : '2px solid #e2e8f0',
                        bgcolor: formData.serviceType === type.value ? 'rgba(37, 99, 235, 0.08)' : 'white',
                        '&:hover': {
                          borderColor: '#2563eb',
                          bgcolor: 'rgba(37, 99, 235, 0.04)',
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease-in-out',
                        height: '100%',
                      }}
                    >
                      <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ color: '#2563eb', mb: 2, fontSize: '3rem' }}>
                          {type.icon}
                        </Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#1e293b' }}>
                          {type.label}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
                          {type.description}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.6 }}>
                          {type.subtitle}
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        );

      case 1:
        if (formData.serviceType === 'shops') {
          return (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                  Add Items for Bulk Repair Service
                </Typography>
                <Alert severity="info" sx={{ mb: 3 }}>
                  <strong>Bulk Service:</strong> Add at least 5 items to proceed. Each item should have complete details.
                </Alert>
                
                {/* Items List */}
                {storeItems.map((item, index) => (
                  <Paper key={item.id} sx={{ p: 3, mb: 2, border: '1px solid #e2e8f0' }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                          Item {index + 1}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          fullWidth
                          select
                          label="Device Type"
                          value={item.deviceType}
                          onChange={(e) => updateStoreItem(item.id, 'deviceType', e.target.value)}
                          required
                          size="small"
                        >
                          {deviceTypes.map((type) => (
                            <MenuItem key={type.value} value={type.value}>
                              {type.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          fullWidth
                          label="Brand"
                          value={item.brand}
                          onChange={(e) => updateStoreItem(item.id, 'brand', e.target.value)}
                          required
                          size="small"
                          placeholder="e.g., Apple, Samsung"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <TextField
                          fullWidth
                          label="Model"
                          value={item.model}
                          onChange={(e) => updateStoreItem(item.id, 'model', e.target.value)}
                          required
                          size="small"
                          placeholder="e.g., iPhone 13"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={2}>
                        <TextField
                          fullWidth
                          type="number"
                          label="Quantity"
                          value={item.quantity}
                          onChange={(e) => updateStoreItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                          required
                          size="small"
                          inputProps={{ min: 1 }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={1}>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => removeStoreItem(item.id)}
                          sx={{ minWidth: 'auto', p: 1 }}
                        >
                          ✕
                        </Button>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Issue Description"
                          value={item.issue}
                          onChange={(e) => updateStoreItem(item.id, 'issue', e.target.value)}
                          required
                          multiline
                          rows={2}
                          size="small"
                          placeholder="Describe the issue with this item"
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                ))}

                {/* Add Item Button */}
                <Box sx={{ textAlign: 'center', mt: 3 }}>
                  <Button
                    variant="outlined"
                    onClick={addStoreItem}
                    sx={{ mr: 2 }}
                  >
                    + Add Another Item
                  </Button>
                  {(() => {
                    const totalQuantity = storeItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
                    return (
                      <Typography variant="body2" color="text.secondary">
                        Items: {storeItems.length} | Total Quantity: {totalQuantity} / 5 minimum required
                      </Typography>
                    );
                  })()}
                </Box>

                {/* Progress Indicator */}
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  {(() => {
                    const totalQuantity = storeItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
                    return (
                      <Typography variant="body2" color={totalQuantity >= 5 ? 'success.main' : 'warning.main'}>
                        {totalQuantity >= 5 
                          ? `✅ Ready to proceed with total quantity: ${totalQuantity}`
                          : `⚠️ Need ${5 - totalQuantity} more quantity to proceed (current: ${totalQuantity})`
                        }
                      </Typography>
                    );
                  })()}
                </Box>
              </Grid>
            </Grid>
          );
        } else {
          return (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                  What type of device needs repair?
                </Typography>
                <Alert severity="info" sx={{ mb: 3 }}>
                  <strong>Home Service:</strong> Select the device type that needs repair. We service all electrical goods.
                </Alert>
                <Grid container spacing={2}>
                  {deviceTypes.map((type) => (
                    <Grid item xs={12} sm={6} md={4} key={type.value}>
                      <Paper
                        onClick={() => setFormData(prev => ({ ...prev, deviceType: type.value }))}
                        sx={{
                          p: 3,
                          cursor: 'pointer',
                          border: formData.deviceType === type.value ? '2px solid #2563eb' : '2px solid transparent',
                          bgcolor: formData.deviceType === type.value ? 'rgba(37, 99, 235, 0.04)' : 'white',
                          '&:hover': {
                            borderColor: '#2563eb',
                            bgcolor: 'rgba(37, 99, 235, 0.04)',
                          },
                          transition: 'all 0.2s ease-in-out',
                        }}
                      >
                        <Box sx={{ textAlign: 'center' }}>
                          <Box sx={{ color: '#2563eb', mb: 1 }}>
                            {type.icon}
                          </Box>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {type.label}
                          </Typography>
                        </Box>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Apple, Samsung, Dell"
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
                  placeholder="e.g., iPhone 13, Galaxy S21"
                />
              </Grid>
            </Grid>
          );
        }

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Select Your Preferred Store Owner
              </Typography>
              <Alert severity="info" sx={{ mb: 3 }}>
                <strong>Choose a Store Owner:</strong> Select from our expert technicians. Each has their own specialization and availability.
              </Alert>
              <Grid container spacing={3}>
                {storeOwners.map((owner) => (
                  <Grid item xs={12} md={4} key={owner.id}>
                    <Paper
                      onClick={() => setFormData(prev => ({ ...prev, selectedStoreOwner: owner.id }))}
                      sx={{
                        p: 3,
                        cursor: 'pointer',
                        border: formData.selectedStoreOwner === owner.id ? '3px solid #1976d2' : '2px solid #e0e0e0',
                        bgcolor: formData.selectedStoreOwner === owner.id ? 'rgba(25, 118, 210, 0.08)' : 'white',
                        '&:hover': {
                          borderColor: '#1976d2',
                          bgcolor: 'rgba(25, 118, 210, 0.04)',
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease-in-out',
                        height: '100%',
                      }}
                    >
                      <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                          <Box
                            sx={{
                              width: 80,
                              height: 80,
                              borderRadius: '50%',
                              bgcolor: '#1976d2',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontSize: '2rem',
                              fontWeight: 'bold',
                            }}
                          >
                            {owner.name.charAt(0)}
                          </Box>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                          {owner.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                          <Rating value={owner.rating} readOnly size="small" />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                            ({owner.rating})
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {owner.totalDevicesRepaired} devices repaired
                        </Typography>
                        <Chip
                          label={owner.isOnline ? 'Online' : 'Offline'}
                          color={owner.isOnline ? 'success' : 'default'}
                          size="small"
                          sx={{ mb: 2 }}
                        />
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                            Specializations:
                          </Typography>
                          <Stack direction="row" spacing={0.5} justifyContent="center" flexWrap="wrap">
                            {owner.specialization.map((spec, idx) => (
                              <Chip
                                key={idx}
                                label={spec}
                                size="small"
                                variant="outlined"
                                sx={{ mb: 0.5, fontSize: '0.7rem' }}
                              />
                            ))}
                          </Stack>
                        </Box>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.phone}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                What type of repair do you need?
              </Typography>
              <Grid container spacing={2}>
                {repairTypes.map((type) => (
                  <Grid item xs={12} sm={6} key={type.value}>
                    <Paper
                      onClick={() => setFormData(prev => ({ ...prev, repairType: type.value }))}
                      sx={{
                        p: 3,
                        cursor: 'pointer',
                        border: formData.repairType === type.value ? '2px solid #2563eb' : '2px solid transparent',
                        bgcolor: formData.repairType === type.value ? 'rgba(37, 99, 235, 0.04)' : 'white',
                        '&:hover': {
                          borderColor: '#2563eb',
                          bgcolor: 'rgba(37, 99, 235, 0.04)',
                        },
                        transition: 'all 0.2s ease-in-out',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {type.label}
                        </Typography>
                        <Chip label={type.price} size="small" color="primary" />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Issue Description"
                name="issueDescription"
                value={formData.issueDescription}
                onChange={handleInputChange}
                multiline
                rows={4}
                required
                placeholder={
                  formData.serviceType === 'shops' 
                    ? "Please describe the issue in detail. Include the number of devices, types, and specific problems. What happened? When did it start? Any error messages?"
                    : "Please describe the issue in detail. What happened? When did it start? Any error messages?"
                }
              />
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Schedule your service appointment
              </Typography>
              {formData.serviceType === 'shops' && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <strong>Bulk Service:</strong> For orders with 5+ devices, we offer special pricing and dedicated support.
                </Alert>
              )}
              {formData.serviceType === 'home' && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <strong>Home Service:</strong> We can come to your location for convenience, or you can drop off at our nearest store.
                </Alert>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Preferred Service Date"
                name="serviceDate"
                value={formData.serviceDate}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                required
                inputProps={{ min: new Date().toISOString().split('T')[0] }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="time"
                label="Preferred Service Time"
                name="serviceTime"
                value={formData.serviceTime}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Preferred Store Location"
                name="preferredStore"
                value={formData.preferredStore}
                onChange={handleInputChange}
                required
                placeholder="Enter your preferred store location or nearest city"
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
      {/* Hero Section */}
      <Box sx={{
        color: 'white',
        minHeight: 260,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: `linear-gradient(rgba(20,30,40,0.7), rgba(20,30,40,0.7)), url('/images/repair.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
        p: { xs: 2, md: 4 },
        textAlign: 'center',
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                borderRadius: '50%',
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                mb: 3,
              }}
            >
              <Build sx={{ fontSize: 40 }} />
            </Box>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Device Repair Service
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
              Professional repair services for all your electronic devices. Our expert technicians ensure quality repairs with warranty.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={6}>
          {/* Main Form */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 4 }}>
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

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    onClick={handleBack}
                    disabled={activeStep === 0}
                    variant="outlined"
                    sx={{ px: 4 }}
                  >
                    Back
                  </Button>
                  {activeStep === steps.length - 1 ? (
                    <Button
                      type="submit"
                      variant="contained"
                      endIcon={<ArrowForward />}
                      sx={{ px: 4 }}
                    >
                      Submit Request
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      endIcon={<ArrowForward />}
                      sx={{ px: 4 }}
                    >
                      Next
                    </Button>
                  )}
                </Box>
              </form>
            </Paper>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* Benefits Card */}
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Why Choose Our Repair Service?
                  </Typography>
                  <Stack spacing={2}>
                    {benefits.map((benefit, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Box sx={{ mt: 0.5 }}>
                          {benefit.icon}
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {benefit.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {benefit.description}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Need Help?
                  </Typography>
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Schedule sx={{ color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          Service Hours
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Mon-Sat: 9AM-7PM
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <LocationOn sx={{ color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          Find Store
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Locate nearest service center
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Repair; 