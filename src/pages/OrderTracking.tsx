import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Search,
  LocalShipping,
  CheckCircle,
  Schedule,
  LocationOn,
  Receipt,
  TrackChanges,
  History,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

interface OrderItem {
  id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  total_price: number;
}

interface Order {
  id: number;
  total_amount: number;
  status: string;
  order_date: string;
  customer_first_name: string;
  customer_last_name: string;
  customer_mobile: string;
  customer_email: string;
  customer_address: string;
  customer_city: string;
  customer_state: string;
  customer_pincode: string;
  payment_method: string;
  payment_id?: string;
  items: OrderItem[];
}

const OrderTracking = () => {
  const { user, isAuthenticated } = useAuth();
  const [searchOrderId, setSearchOrderId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'track' | 'history'>('track');

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchUserOrders();
    }
  }, [isAuthenticated, user]);

  const fetchUserOrders = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/orders/${user?.id}`);
      if (response.ok) {
        const orders = await response.json();
        setUserOrders(orders);
      }
    } catch (err) {
      console.error('Failed to fetch user orders:', err);
    }
  };

  const trackOrder = async () => {
    if (!searchOrderId.trim()) {
      setError('Please enter an order ID');
      return;
    }

    setLoading(true);
    setError('');
    setTrackedOrder(null);

    try {
      const response = await fetch(`http://localhost:4000/api/orders/track/${searchOrderId}`);
      if (response.ok) {
        const order = await response.json();
        setTrackedOrder(order);
      } else {
        setError('Order not found. Please check your order ID.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to track order';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'warning';
      case 'confirmed':
        return 'success';
      case 'shipped':
        return 'info';
      case 'delivered':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return <Schedule />;
      case 'confirmed':
        return <CheckCircle />;
      case 'shipped':
        return <LocalShipping />;
      case 'delivered':
        return <CheckCircle />;
      case 'cancelled':
        return <Receipt />;
      default:
        return <TrackChanges />;
    }
  };

  const getOrderSteps = (status: string) => {
    const steps = ['Order Placed', 'Confirmed', 'Shipped', 'Delivered'];
    let currentStep = 0;

    switch (status.toLowerCase()) {
      case 'pending':
        currentStep = 0;
        break;
      case 'confirmed':
        currentStep = 1;
        break;
      case 'shipped':
        currentStep = 2;
        break;
      case 'delivered':
        currentStep = 3;
        break;
      default:
        currentStep = 0;
    }

    return { steps, currentStep };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, textAlign: 'center' }}>
        Order Tracking
      </Typography>

      {/* Tab Navigation */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item>
            <Button
              variant={activeTab === 'track' ? 'contained' : 'outlined'}
              onClick={() => setActiveTab('track')}
              startIcon={<TrackChanges />}
            >
              Track Order
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant={activeTab === 'history' ? 'contained' : 'outlined'}
              onClick={() => setActiveTab('history')}
              startIcon={<History />}
            >
              Order History
            </Button>
          </Grid>
        </Grid>
      </Box>

      {activeTab === 'track' && (
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Track Your Order
          </Typography>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                label="Enter Order ID"
                value={searchOrderId}
                onChange={(e) => setSearchOrderId(e.target.value)}
                placeholder="e.g., 12345"
                helperText="Enter the order ID you received after placing your order"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Button
                fullWidth
                variant="contained"
                onClick={trackOrder}
                disabled={loading || !searchOrderId.trim()}
                startIcon={<Search />}
                sx={{ py: 1.5 }}
              >
                {loading ? 'Tracking...' : 'Track Order'}
              </Button>
            </Grid>
          </Grid>

          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          {trackedOrder && (
            <Box sx={{ mt: 4 }}>
              <Divider sx={{ mb: 3 }} />
              
              {/* Order Status Stepper */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Order Progress
                </Typography>
                <Stepper activeStep={getOrderSteps(trackedOrder.status).currentStep} alternativeLabel>
                  {getOrderSteps(trackedOrder.status).steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
              </Box>

              {/* Order Details */}
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Order Information
                      </Typography>
                      <List dense>
                        <ListItem>
                          <ListItemIcon>
                            <Receipt />
                          </ListItemIcon>
                          <ListItemText 
                            primary="Order ID" 
                            secondary={`#${trackedOrder.id}`} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemIcon>
                            <Schedule />
                          </ListItemIcon>
                          <ListItemText 
                            primary="Order Date" 
                            secondary={formatDate(trackedOrder.order_date)} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemIcon>
                            <CheckCircle />
                          </ListItemIcon>
                          <ListItemText 
                            primary="Status" 
                            secondary={
                              <Chip 
                                label={trackedOrder.status} 
                                color={getStatusColor(trackedOrder.status) as any}
                                icon={getStatusIcon(trackedOrder.status)}
                                size="small"
                              />
                            } 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemIcon>
                            <Receipt />
                          </ListItemIcon>
                          <ListItemText 
                            primary="Payment Method" 
                            secondary={trackedOrder.payment_method === 'razorpay' ? 'Online Payment (Razorpay)' : 'Cash on Delivery'} 
                          />
                        </ListItem>
                        {trackedOrder.payment_id && (
                          <ListItem>
                            <ListItemIcon>
                              <Receipt />
                            </ListItemIcon>
                            <ListItemText 
                              primary="Payment ID" 
                              secondary={trackedOrder.payment_id} 
                            />
                          </ListItem>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Customer Details
                      </Typography>
                      <List dense>
                        <ListItem>
                          <ListItemText 
                            primary="Name" 
                            secondary={`${trackedOrder.customer_first_name} ${trackedOrder.customer_last_name}`} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Email" 
                            secondary={trackedOrder.customer_email} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Mobile" 
                            secondary={trackedOrder.customer_mobile} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemIcon>
                            <LocationOn />
                          </ListItemIcon>
                          <ListItemText 
                            primary="Address" 
                            secondary={`${trackedOrder.customer_address}, ${trackedOrder.customer_city}, ${trackedOrder.customer_state} - ${trackedOrder.customer_pincode}`} 
                          />
                        </ListItem>
                      </List>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Order Items
                      </Typography>
                      <List>
                        {trackedOrder.items.map((item, index) => (
                          <ListItem key={item.id} divider={index < trackedOrder.items.length - 1}>
                            <ListItemText
                              primary={item.product_name}
                              secondary={`Quantity: ${item.quantity} × ₹${item.product_price.toLocaleString('en-IN')}`}
                            />
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              ₹{item.total_price.toLocaleString('en-IN')}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>
                      <Divider sx={{ my: 2 }} />
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          Total: ₹{trackedOrder.total_amount.toLocaleString('en-IN')}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}
        </Paper>
      )}

      {activeTab === 'history' && (
        <Paper sx={{ p: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Your Order History
          </Typography>
          
          {!isAuthenticated ? (
            <Alert severity="info">
              Please log in to view your order history.
            </Alert>
          ) : userOrders.length === 0 ? (
            <Alert severity="info">
              You haven't placed any orders yet.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {userOrders.map((order) => (
                <Grid item xs={12} key={order.id}>
                  <Card>
                    <CardContent>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} md={3}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Order #{order.id}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(order.order_date)}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Chip 
                            label={order.status} 
                            color={getStatusColor(order.status) as any}
                            icon={getStatusIcon(order.status)}
                          />
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Typography variant="body2" color="text.secondary">
                            {order.items.length} item(s)
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            ₹{order.total_amount.toLocaleString('en-IN')}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => {
                              setSearchOrderId(order.id.toString());
                              setActiveTab('track');
                              trackOrder();
                            }}
                          >
                            Track Order
                          </Button>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Paper>
      )}
    </Container>
  );
};

export default OrderTracking;
