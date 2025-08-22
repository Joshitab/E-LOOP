import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Container,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Stack,
  Alert,
  Breadcrumbs,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Home,
  NavigateNext,
  AddPhotoAlternate,
  Delete,
  Save,
  PhoneAndroid,
  Laptop,
  Tablet,
  Computer,
  DevicesOther,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const deviceTypes = [
  { value: 'smartphone', label: 'Smartphone', icon: <PhoneAndroid /> },
  { value: 'laptop', label: 'Laptop', icon: <Laptop /> },
  { value: 'tablet', label: 'Tablet', icon: <Tablet /> },
  { value: 'desktop', label: 'Desktop Computer', icon: <Computer /> },
  { value: 'other', label: 'Other Device', icon: <DevicesOther /> },
];

const conditions = [
  { value: 'excellent', label: 'Excellent', description: 'Like new, minimal wear', discount: 0 },
  { value: 'good', label: 'Good', description: 'Minor scratches, fully functional', discount: 15 },
  { value: 'fair', label: 'Fair', description: 'Visible wear, some cosmetic issues', discount: 30 },
  { value: 'poor', label: 'Poor', description: 'Significant wear, may need repairs', discount: 50 },
];

const brands = {
  smartphone: ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Huawei', 'Other'],
  laptop: ['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'MSI', 'Other'],
  tablet: ['Apple', 'Samsung', 'Microsoft', 'Amazon', 'Lenovo', 'Other'],
  desktop: ['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Custom Built', 'Other'],
  other: ['Apple', 'Samsung', 'Sony', 'LG', 'Other'],
};

const SellDevice = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    deviceType: '',
    brand: '',
    model: '',
    condition: '',
    originalPrice: '',
    askingPrice: '',
    description: '',
    images: [] as string[],
    contactInfo: '',
    location: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }

    // Auto-calculate asking price based on condition
    if (field === 'originalPrice' || field === 'condition') {
      const originalPrice = field === 'originalPrice' ? Number(value) : Number(formData.originalPrice);
      const condition = field === 'condition' ? value : formData.condition;
      
      if (originalPrice && condition) {
        const conditionData = conditions.find(c => c.value === condition);
        if (conditionData) {
          const discount = conditionData.discount / 100;
          const askingPrice = originalPrice * (1 - discount);
          setFormData(prev => ({
            ...prev,
            askingPrice: askingPrice.toFixed(0),
          }));
        }
      }
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...newImages].slice(0, 5), // Limit to 5 images
      }));
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.deviceType) newErrors.deviceType = 'Please select a device type';
    if (!formData.brand) newErrors.brand = 'Please select a brand';
    if (!formData.model) newErrors.model = 'Please enter the model';
    if (!formData.condition) newErrors.condition = 'Please select the condition';
    if (!formData.originalPrice) newErrors.originalPrice = 'Please enter the original price';
    if (!formData.askingPrice) newErrors.askingPrice = 'Please enter the asking price';
    if (!formData.description) newErrors.description = 'Please provide a description';
    if (!formData.contactInfo) newErrors.contactInfo = 'Please provide contact information';
    if (!formData.location) newErrors.location = 'Please provide your location';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:4000/api/device-listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          deviceType: formData.deviceType,
          brand: formData.brand,
          model: formData.model,
          condition: formData.condition,
          originalPrice: parseFloat(formData.originalPrice),
          askingPrice: parseFloat(formData.askingPrice),
          description: formData.description,
          contactInfo: formData.contactInfo,
          location: formData.location,
          images: formData.images,
          userId: user?.id || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit listing');
      }

      const result = await response.json();
      console.log('Device listing submitted:', result);
      setSuccess(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          deviceType: '',
          brand: '',
          model: '',
          condition: '',
          originalPrice: '',
          askingPrice: '',
          description: '',
          images: [],
          contactInfo: '',
          location: '',
        });
        setSuccess(false);
      }, 3000);
      
    } catch (error) {
      console.error('Error submitting listing:', error);
      setErrors({ submit: 'Failed to submit listing. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSuggestedPrice = () => {
    if (!formData.originalPrice || !formData.condition) return null;
    
    const conditionData = conditions.find(c => c.value === formData.condition);
    if (!conditionData) return null;
    
    const originalPrice = Number(formData.originalPrice);
    const discount = conditionData.discount / 100;
    return originalPrice * (1 - discount);
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ bgcolor: 'secondary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Sell Your Device
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
              Turn your used electronics into cash. List your device with condition-based pricing and reach thousands of potential buyers.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNext fontSize="small" />} 
          sx={{ mb: 3 }}
        >
          <Button
            component={RouterLink}
            to="/"
            startIcon={<Home />}
            sx={{ color: 'text.secondary' }}
          >
            Home
          </Button>
          <Button
            component={RouterLink}
            to="/shop"
            sx={{ color: 'text.secondary' }}
          >
            Shop
          </Button>
          <Typography color="text.primary">Sell Device</Typography>
        </Breadcrumbs>

        {success && (
          <Alert severity="success" sx={{ mb: 4 }}>
            Your device listing has been submitted successfully! It will be reviewed and published within 24 hours.
          </Alert>
        )}

        <Grid container spacing={4}>
          {/* Form */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Device Information
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  {/* Device Type */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                      What type of device are you selling?
                    </Typography>
                    <Grid container spacing={2}>
                      {deviceTypes.map((type) => (
                        <Grid item xs={12} sm={6} md={4} key={type.value}>
                          <Paper
                            onClick={() => handleInputChange('deviceType', type.value)}
                            sx={{
                              p: 3,
                              cursor: 'pointer',
                              border: formData.deviceType === type.value ? '2px solid #10b981' : '2px solid transparent',
                              bgcolor: formData.deviceType === type.value ? 'rgba(16, 185, 129, 0.04)' : 'white',
                              '&:hover': {
                                borderColor: '#10b981',
                                bgcolor: 'rgba(16, 185, 129, 0.04)',
                              },
                              transition: 'all 0.2s ease-in-out',
                            }}
                          >
                            <Box sx={{ textAlign: 'center' }}>
                              <Box sx={{ color: '#10b981', mb: 1 }}>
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
                    {errors.deviceType && (
                      <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                        {errors.deviceType}
                      </Typography>
                    )}
                  </Grid>

                  {/* Brand and Model */}
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth error={!!errors.brand}>
                      <InputLabel>Brand</InputLabel>
                      <Select
                        value={formData.brand}
                        onChange={(e) => handleInputChange('brand', e.target.value)}
                        label="Brand"
                        disabled={!formData.deviceType}
                      >
                        {formData.deviceType && brands[formData.deviceType as keyof typeof brands]?.map((brand) => (
                          <MenuItem key={brand} value={brand}>
                            {brand}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {errors.brand && (
                      <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                        {errors.brand}
                      </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Model"
                      value={formData.model}
                      onChange={(e) => handleInputChange('model', e.target.value)}
                      placeholder="e.g., iPhone 13, MacBook Air M2"
                      error={!!errors.model}
                      helperText={errors.model}
                    />
                  </Grid>

                  {/* Condition */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                      What's the condition of your device?
                    </Typography>
                    <Grid container spacing={2}>
                      {conditions.map((condition) => (
                        <Grid item xs={12} sm={6} key={condition.value}>
                          <Paper
                            onClick={() => handleInputChange('condition', condition.value)}
                            sx={{
                              p: 3,
                              cursor: 'pointer',
                              border: formData.condition === condition.value ? '2px solid #10b981' : '2px solid transparent',
                              bgcolor: formData.condition === condition.value ? 'rgba(16, 185, 129, 0.04)' : 'white',
                              '&:hover': {
                                borderColor: '#10b981',
                                bgcolor: 'rgba(16, 185, 129, 0.04)',
                              },
                              transition: 'all 0.2s ease-in-out',
                            }}
                          >
                            <Box>
                              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                {condition.label}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                {condition.description}
                              </Typography>
                              <Chip 
                                label={`${condition.discount}% off original price`} 
                                size="small" 
                                color="secondary"
                              />
                            </Box>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                    {errors.condition && (
                      <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                        {errors.condition}
                      </Typography>
                    )}
                  </Grid>

                  {/* Pricing */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Original Price (INR)"
                      type="number"
                      value={formData.originalPrice}
                      onChange={(e) => handleInputChange('originalPrice', e.target.value)}
                      InputProps={{
                        startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                      }}
                      error={!!errors.originalPrice}
                      helperText={errors.originalPrice}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Asking Price (INR)"
                      type="number"
                      value={formData.askingPrice}
                      onChange={(e) => handleInputChange('askingPrice', e.target.value)}
                      InputProps={{
                        startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                      }}
                      error={!!errors.askingPrice}
                      helperText={errors.askingPrice}
                    />
                  </Grid>

                  {getSuggestedPrice() && (
                    <Grid item xs={12}>
                      <Alert severity="info">
                        <Typography variant="body2">
                          Suggested price based on condition: <strong>₹{getSuggestedPrice()?.toLocaleString('en-IN')}</strong>
                        </Typography>
                      </Alert>
                    </Grid>
                  )}

                  {/* Description */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description"
                      multiline
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe your device, any issues, included accessories, etc."
                      error={!!errors.description}
                      helperText={errors.description}
                    />
                  </Grid>

                  {/* Images */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      Upload Photos (Max 5)
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <input
                        accept="image/*"
                        style={{ display: 'none' }}
                        id="image-upload"
                        multiple
                        type="file"
                        onChange={handleImageUpload}
                      />
                      <label htmlFor="image-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<AddPhotoAlternate />}
                          disabled={formData.images.length >= 5}
                        >
                          Add Photos
                        </Button>
                      </label>
                    </Box>
                    <Grid container spacing={2}>
                      {formData.images.map((image, index) => (
                        <Grid item key={index}>
                          <Box sx={{ position: 'relative' }}>
                            <img
                              src={image}
                              alt={`Device ${index + 1}`}
                              style={{
                                width: 100,
                                height: 100,
                                objectFit: 'cover',
                                borderRadius: 8,
                              }}
                            />
                            <IconButton
                              size="small"
                              onClick={() => removeImage(index)}
                              sx={{
                                position: 'absolute',
                                top: -8,
                                right: -8,
                                bgcolor: 'error.main',
                                color: 'white',
                                '&:hover': {
                                  bgcolor: 'error.dark',
                                },
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>

                  {/* Contact Information */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Contact Information"
                      value={formData.contactInfo}
                      onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                      placeholder="Phone number or email"
                      error={!!errors.contactInfo}
                      helperText={errors.contactInfo}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="City, State"
                      error={!!errors.location}
                      helperText={errors.location}
                    />
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={isSubmitting}
                      startIcon={<Save />}
                      sx={{ py: 1.5 }}
                    >
                      {isSubmitting ? 'Submitting...' : 'List Device for Sale'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* Tips Card */}
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Tips for Better Sales
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        📸 Take Clear Photos
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Show all angles and any damage clearly
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        📝 Be Honest About Condition
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Accurate descriptions build trust with buyers
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        💰 Price Competitively
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Research similar listings for fair pricing
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        🔒 Safe Transactions
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Meet in public places or use secure payment methods
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Commission Info */}
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Commission Structure
                  </Typography>
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Sale Price &lt; ₹8,000</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>5%</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Sale Price ₹8,000–₹40,000</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>3%</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Sale Price &gt; ₹40,000</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>2%</Typography>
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

export default SellDevice; 