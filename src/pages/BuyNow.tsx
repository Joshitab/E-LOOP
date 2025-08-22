import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Container,
  Paper,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Divider,
  Alert,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  ShoppingCart,
  Person,
  Payment,
  CheckCircle,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

// Declare Razorpay type
declare global {
  interface Window {
    Razorpay: any;
  }
}

interface BuyNowItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
}

interface CustomerInfo {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
}

const steps = ['Order Summary', 'Customer Information', 'Payment Link & Confirmation'];

const BuyNow = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [buyNowItems, setBuyNowItems] = useState<BuyNowItem[]>([]);
  const [total, setTotal] = useState(0);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Get items from localStorage
    const storedItems = localStorage.getItem('buyNowItems');
    const storedTotal = localStorage.getItem('buyNowTotal');
    
    if (!storedItems || !storedTotal) {
      navigate('/cart');
      return;
    }

    try {
      const items = JSON.parse(storedItems);
      const totalAmount = parseFloat(storedTotal);
      setBuyNowItems(items);
      setTotal(totalAmount);
      
      // Pre-fill email if user is logged in
      if (isAuthenticated && user) {
        setCustomerInfo(prev => ({
          ...prev,
          email: user.email,
          firstName: user.name.split(' ')[0] || '',
          lastName: user.name.split(' ').slice(1).join(' ') || '',
        }));
      }
    } catch (err) {
      navigate('/cart');
    }
  }, [navigate, isAuthenticated, user]);

  const handleInputChange = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 0:
        return buyNowItems.length > 0;
      case 1:
        return !!(customerInfo.firstName && customerInfo.lastName && customerInfo.mobile && 
                 customerInfo.email && customerInfo.address && customerInfo.city && 
                 customerInfo.state && customerInfo.pincode && customerInfo.paymentMethod);
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const processRazorpayPayment = async () => {
    try {
      console.log('Opening Razorpay payment link for amount:', total);
      
      // Validate customer information
      if (!customerInfo.firstName || !customerInfo.email || !customerInfo.mobile) {
        throw new Error('Please fill in all required customer information');
      }
      
      // Use the direct payment link format
      const paymentLink = `https://razorpay.me/@anumalalokesh`;
      
      console.log('Payment link:', paymentLink);
      
      // Try to open payment link in new tab/window
      const paymentWindow = window.open(paymentLink, '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes');
      
      if (!paymentWindow) {
        // If popup is blocked, try to redirect in same window
        console.log('Popup blocked, redirecting in same window');
        window.location.href = paymentLink;
      } else {
        console.log('Payment window opened successfully');
      }
      
      // Show success message and proceed with order
      setSuccess(true);
      
      // Clear localStorage
      localStorage.removeItem('buyNowItems');
      localStorage.removeItem('buyNowTotal');
      
      // Redirect to success page after a delay
      setTimeout(() => {
        navigate('/orders');
      }, 3000);
      
    } catch (error) {
      console.error('Payment link error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setError(`Payment link error: ${errorMessage}`);
      setLoading(false);
    }
  };

  const saveOrderToDatabase = async (paymentId?: string) => {
    try {
      console.log('Saving order to database...');
      console.log('User:', user);
      console.log('User ID:', user?.id);
      console.log('Is Authenticated:', isAuthenticated);
      
      const orderData = {
        customerInfo,
        items: buyNowItems,
        total,
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        userId: user?.id || null,
        paymentId,
      };

      console.log('Order data being sent:', orderData);

      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Server error response:', errorData);
        throw new Error(errorData.message || 'Failed to place order');
      }

      const result = await response.json();
      console.log('Order created successfully:', result);
      setSuccess(true);
      
      // Clear localStorage
      localStorage.removeItem('buyNowItems');
      localStorage.removeItem('buyNowTotal');
      
      // Redirect to success page or order confirmation
      setTimeout(() => {
        navigate('/orders');
      }, 3000);

    } catch (err) {
      console.error('Error saving order:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to place order';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(1)) return;

    // Check if user is authenticated
    if (!isAuthenticated || !user) {
      setError('Please log in to place an order');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (customerInfo.paymentMethod === 'razorpay') {
        // For online payments, always go through payment gateway
        console.log('Place Order clicked - opening payment gateway...');
        await processRazorpayPayment();
      } else {
        // For COD orders
        await saveOrderToDatabase();
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to place order. Please try again.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  // Auto-trigger payment when all details are filled and Razorpay is selected
  const handlePaymentTrigger = async () => {
    console.log('Payment trigger clicked!');
    console.log('Payment method:', customerInfo.paymentMethod);
    console.log('Form validation:', validateStep(1));
    
    if (customerInfo.paymentMethod === 'razorpay' && validateStep(1)) {
      setLoading(true);
      setError('');
      try {
        console.log('Starting Razorpay payment process...');
        await processRazorpayPayment();
      } catch (err) {
        console.error('Payment trigger error:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to initialize payment. Please try again.';
        setError(errorMessage);
        setLoading(false);
      }
    }
  };

  // Fallback payment method using standard Razorpay checkout
  const processStandardRazorpayPayment = async () => {
    try {
      console.log('Using standard Razorpay checkout for amount:', total);
      
      // Create Razorpay order
      const orderResponse = await fetch('http://localhost:4000/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: total,
          currency: 'INR',
          receipt: `order_${Date.now()}`,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error('Failed to create payment order');
      }

      const orderData = await orderResponse.json();

      // Initialize Razorpay payment
      const options = {
        key: 'rzp_test_R8LQZNG0fPy1cy',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'E-LOOP',
        description: 'Electronic Waste Management Services',
        order_id: orderData.orderId,
        handler: async function (response: any) {
          try {
            // Verify payment
            const verifyResponse = await fetch('http://localhost:4000/api/payment/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            if (!verifyResponse.ok) {
              throw new Error('Payment verification failed');
            }

            const verifyData = await verifyResponse.json();

            if (verifyData.verified) {
              // Save order to database with payment info
              await saveOrderToDatabase(verifyData.paymentId);
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (error) {
            setError('Payment verification failed. Please try again.');
            setLoading(false);
          }
        },
        prefill: {
          name: `${customerInfo.firstName} ${customerInfo.lastName}`,
          email: customerInfo.email,
          contact: customerInfo.mobile,
        },
        theme: {
          color: '#2563eb',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Standard payment error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to initialize standard payment. Please try again.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Order Summary
            </Typography>
            <Grid container spacing={2}>
              {buyNowItems.map((item) => (
                <Grid item xs={12} key={item.id}>
                  <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }} 
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                      </Typography>
                    </Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
            <Divider sx={{ my: 3 }} />
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                Total: ₹{total.toLocaleString('en-IN')}
              </Typography>
            </Box>
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Customer Information
            </Typography>
            
            {!isAuthenticated && (
              <Alert severity="warning" sx={{ mb: 3 }}>
                Please log in to continue with your order. 
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={() => navigate('/auth')} 
                  sx={{ ml: 2 }}
                >
                  Login Now
                </Button>
              </Alert>
            )}
            
            {/* Progress indicator */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Form Completion
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {(() => {
                    const totalFields = 8; // firstName, lastName, mobile, email, address, city, state, pincode
                    const filledFields = [
                      customerInfo.firstName,
                      customerInfo.lastName,
                      customerInfo.mobile,
                      customerInfo.email,
                      customerInfo.address,
                      customerInfo.city,
                      customerInfo.state,
                      customerInfo.pincode
                    ].filter(field => field.trim() !== '').length;
                    return `${filledFields}/${totalFields}`;
                  })()}
                </Typography>
              </Box>
              <Box sx={{ 
                width: '100%', 
                height: 8, 
                bgcolor: '#e5e7eb', 
                borderRadius: 4,
                overflow: 'hidden'
              }}>
                <Box sx={{ 
                  width: `${(() => {
                    const totalFields = 8;
                    const filledFields = [
                      customerInfo.firstName,
                      customerInfo.lastName,
                      customerInfo.mobile,
                      customerInfo.email,
                      customerInfo.address,
                      customerInfo.city,
                      customerInfo.state,
                      customerInfo.pincode
                    ].filter(field => field.trim() !== '').length;
                    return (filledFields / totalFields) * 100;
                  })()}%`,
                  height: '100%',
                  bgcolor: validateStep(1) ? '#10b981' : '#f59e0b',
                  transition: 'width 0.3s ease-in-out'
                }} />
              </Box>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name *"
                  value={customerInfo.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name *"
                  value={customerInfo.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Mobile Number "
                  value={customerInfo.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  required
                  inputProps={{ maxLength: 10 }}
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email "
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address "
                  multiline
                  rows={3}
                  value={customerInfo.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="City "
                  value={customerInfo.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="State "
                  value={customerInfo.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  required
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Pincode "
                  value={customerInfo.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value)}
                  required
                  inputProps={{ maxLength: 6 }}
                  disabled={!isAuthenticated}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl component="fieldset">
                  <FormLabel component="legend">Payment Method *</FormLabel>
                  <RadioGroup
                    value={customerInfo.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  >
                    <FormControlLabel 
                      value="cod" 
                      control={<Radio disabled={!isAuthenticated} />} 
                      label="Cash on Delivery" 
                      disabled={!isAuthenticated}
                    />
                    <FormControlLabel 
                      value="razorpay" 
                      control={<Radio disabled={!isAuthenticated} />} 
                      label="Online Payment (Razorpay)" 
                      disabled={!isAuthenticated}
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
              
              {/* Auto-payment trigger for Razorpay */}
              {customerInfo.paymentMethod === 'razorpay' && (
                <Grid item xs={12}>
                  <Box sx={{ mt: 2, textAlign: 'center' }}>
                    {validateStep(1) ? (
                      <>
                        <Button
                          variant="contained"
                          color="primary"
                          size="large"
                          onClick={handlePaymentTrigger}
                          disabled={loading || !isAuthenticated}
                          sx={{ 
                            px: 4, 
                            py: 1.5, 
                            fontSize: '1.1rem',
                            background: 'linear-gradient(45deg, #2563eb, #1d4ed8)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #1d4ed8, #1e40af)',
                            }
                          }}
                        >
                          {loading ? 'Opening Payment Link...' : 'Pay with @anumalalokesh'}
                        </Button>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Click to open your direct Razorpay payment link
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                          Direct Payment: razorpay.me/@anumalalokesh
                        </Typography>
                        
                        {/* Fallback payment option */}
                        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e5e7eb' }}>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Having issues with the payment link?
                          </Typography>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={processStandardRazorpayPayment}
                            disabled={loading}
                            sx={{ fontSize: '0.875rem' }}
                          >
                            Use Standard Checkout
                          </Button>
                        </Box>
                      </>
                    ) : (
                      <Box sx={{ 
                        p: 2, 
                        bgcolor: '#fef3c7', 
                        borderRadius: 2, 
                        border: '1px solid #f59e0b' 
                      }}>
                        <Typography variant="body2" color="#92400e" sx={{ fontWeight: 500 }}>
                          ⚠️ Please fill in all required fields to proceed with payment
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Grid>
              )}
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box sx={{ textAlign: 'center' }}>
            {success ? (
              <Box>
                <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: 'success.main' }}>
                  {customerInfo.paymentMethod === 'razorpay' ? 'Payment Successful & Order Confirmed!' : 'Order Placed Successfully!'}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                  {customerInfo.paymentMethod === 'razorpay' 
                    ? 'Your payment has been processed successfully and your order is confirmed. You will receive an order confirmation email shortly.'
                    : 'Thank you for your purchase. You will receive an order confirmation email shortly.'
                  }
                </Typography>
                {customerInfo.paymentMethod === 'razorpay' && (
                  <Box sx={{ 
                    p: 2, 
                    bgcolor: '#ecfdf5', 
                    borderRadius: 2, 
                    border: '1px solid #10b981',
                    mb: 2
                  }}>
                    <Typography variant="body2" color="#065f46" sx={{ fontWeight: 500 }}>
                      ✅ Payment processed via Razorpay
                    </Typography>
                  </Box>
                )}
                <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/orders')}
                    sx={{ px: 4 }}
                  >
                    View Orders
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/order-tracking')}
                    sx={{ px: 4 }}
                  >
                    Track Orders
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Review & Confirm
                </Typography>
                <Paper sx={{ p: 3, mb: 3, textAlign: 'left' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Customer Details
                  </Typography>
                  <Typography variant="body1">
                    <strong>Name:</strong> {customerInfo.firstName} {customerInfo.lastName}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Mobile:</strong> {customerInfo.mobile}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Email:</strong> {customerInfo.email}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Address:</strong> {customerInfo.address}, {customerInfo.city}, {customerInfo.state} - {customerInfo.pincode}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Payment Method:</strong> {customerInfo.paymentMethod === 'razorpay' ? 'Online Payment (Razorpay)' : 'Cash on Delivery'}
                  </Typography>
                </Paper>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', mb: 3 }}>
                  Total Amount: ₹{total.toLocaleString('en-IN')}
                </Typography>
                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}
              </Box>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  if (buyNowItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 4 }}>
          No items to purchase
        </Typography>
        <Button variant="contained" onClick={() => navigate('/cart')} fullWidth>
          Return to Cart
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, textAlign: 'center' }}>
        Complete Your Purchase
      </Typography>

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step Content */}
      <Paper sx={{ p: 4, mb: 4 }}>
        {renderStepContent(activeStep)}
      </Paper>

      {/* Navigation Buttons */}
      {!success && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>
          <Box>
            {activeStep === steps.length - 1 ? (
              <Box sx={{ textAlign: 'center' }}>
                {customerInfo.paymentMethod === 'razorpay' && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    ⚠️ Clicking will open your direct Razorpay payment link
                  </Typography>
                )}
                                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={loading || !validateStep(1) || !isAuthenticated}
                  sx={{ px: 4 }}
                >
                  {loading ? 'Processing...' : 
                  customerInfo.paymentMethod === 'razorpay' ? 'Pay with @anumalalokesh' : 'Place Order'
                }
                </Button>
              </Box>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={!validateStep(activeStep) || !isAuthenticated}
              >
                Next
              </Button>
            )}
          </Box>
        </Box>
      )}
    </Container>
  );
};

export default BuyNow;
