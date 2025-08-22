import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
  Avatar,
  Chip,
  Stack,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Button,
  Alert,
  CircularProgress,
  Rating,
  IconButton,
} from '@mui/material';
import {
  Business,
  Build,
  Phone,
  Email,
  LocationOn,
  Star,
  TrendingUp,
  Group,
  CheckCircle,
  Schedule,
  Notifications,
  Call,
  Message,
} from '@mui/icons-material';

interface StoreOwner {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  rating: number;
  totalDevicesRepaired: number;
  totalOrders: number;
  isOnline: boolean;
  avatar: string;
}

interface RecentOrder {
  id: string;
  customerName: string;
  deviceType: string;
  issue: string;
  status: 'pending' | 'in-progress' | 'completed' | 'accepted';
  orderDate: string;
  estimatedCompletion: string;
  assignedTo: string;
}

const storeOwners: StoreOwner[] = [
  {
    id: '1',
    name: 'Karthikeya',
    phone: '+91 98765 43210',
    email: 'karthikeya@eloop.com',
    location: 'Hyderabad, Telangana',
    rating: 4.8,
    totalDevicesRepaired: 1247,
    totalOrders: 89,
    isOnline: true,
    avatar: '/images/karthikeya.jpg',
  },
  {
    id: '2',
    name: 'Lokesh',
    phone: '+91 98765 43211',
    email: 'lokesh@eloop.com',
    location: 'Hyderabad, Telangana',
    rating: 4.6,
    totalDevicesRepaired: 892,
    totalOrders: 67,
    isOnline: true,
    avatar: '/images/lokesh.jpg',
  },
  {
    id: '3',
    name: 'Rajesh',
    phone: '+91 98765 43212',
    email: 'rajesh@eloop.com',
    location: 'Hyderabad, Telangana',
    rating: 4.7,
    totalDevicesRepaired: 1056,
    totalOrders: 78,
    isOnline: false,
    avatar: '/images/rajesh.jpg',
  },
];

const recentOrders: RecentOrder[] = [
  {
    id: 'ORD001',
    customerName: 'John Doe',
    deviceType: 'iPhone 13',
    issue: 'Screen replacement',
    status: 'pending',
    orderDate: '2024-01-15',
    estimatedCompletion: '2024-01-17',
    assignedTo: 'Karthikeya',
  },
  {
    id: 'ORD002',
    customerName: 'Jane Smith',
    deviceType: 'Samsung Galaxy S21',
    issue: 'Battery replacement',
    status: 'in-progress',
    orderDate: '2024-01-14',
    estimatedCompletion: '2024-01-16',
    assignedTo: 'Lokesh',
  },
  {
    id: 'ORD003',
    customerName: 'Mike Johnson',
    deviceType: 'MacBook Pro',
    issue: 'Keyboard replacement',
    status: 'completed',
    orderDate: '2024-01-13',
    estimatedCompletion: '2024-01-15',
    assignedTo: 'Karthikeya',
  },
  {
    id: 'ORD004',
    customerName: 'Sarah Wilson',
    deviceType: 'iPad Air',
    issue: 'Charging port repair',
    status: 'accepted',
    orderDate: '2024-01-12',
    estimatedCompletion: '2024-01-14',
    assignedTo: 'Lokesh',
  },
];

const EnterpriseDashboard = () => {
  const [selectedOwner, setSelectedOwner] = useState<StoreOwner | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCallOwner = (owner: StoreOwner) => {
    // In a real app, this would initiate a call
    alert(`Calling ${owner.name} at ${owner.phone}`);
  };

  const handleMessageOwner = (owner: StoreOwner) => {
    // In a real app, this would open a messaging interface
    alert(`Opening chat with ${owner.name}`);
  };

  const handleAcceptOrder = (orderId: string) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      alert(`Order ${orderId} accepted successfully!`);
      setLoading(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'in-progress': return 'info';
      case 'completed': return 'success';
      case 'accepted': return 'primary';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Schedule />;
      case 'in-progress': return <Build />;
      case 'completed': return <CheckCircle />;
      case 'accepted': return <CheckCircle />;
      default: return <Schedule />;
    }
  };

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1976d2' }}>
            E-Enterprise Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Manage your store operations and track device repairs
          </Typography>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUp sx={{ fontSize: 40, color: '#1976d2', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {storeOwners.reduce((sum, owner) => sum + owner.totalDevicesRepaired, 0)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Devices Repaired
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Group sx={{ fontSize: 40, color: '#2e7d32', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {storeOwners.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Store Owners
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Build sx={{ fontSize: 40, color: '#ed6c02', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {recentOrders.filter(order => order.status === 'pending').length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Pending Orders
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Star sx={{ fontSize: 40, color: '#f59e0b', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {storeOwners.reduce((sum, owner) => sum + owner.rating, 0) / storeOwners.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Average Rating
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Store Owners */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Store Owners
                </Typography>
                <Stack spacing={2}>
                  {storeOwners.map((owner) => (
                    <Paper key={owner.id} sx={{ p: 2, border: '1px solid #e0e0e0' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar
                          src={owner.avatar}
                          sx={{ width: 60, height: 60, mr: 2, bgcolor: '#1976d2' }}
                        >
                          {owner.name.charAt(0)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {owner.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Rating value={owner.rating} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary">
                              ({owner.rating})
                            </Typography>
                          </Box>
                          <Chip
                            label={owner.isOnline ? 'Online' : 'Offline'}
                            color={owner.isOnline ? 'success' : 'default'}
                            size="small"
                            sx={{ mt: 1 }}
                          />
                        </Box>
                        <Box>
                          <IconButton
                            onClick={() => handleCallOwner(owner)}
                            sx={{ color: '#1976d2', mr: 1 }}
                          >
                            <Call />
                          </IconButton>
                          <IconButton
                            onClick={() => handleMessageOwner(owner)}
                            sx={{ color: '#1976d2' }}
                          >
                            <Message />
                          </IconButton>
                        </Box>
                      </Box>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.phone}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.email}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="body2" color="text.secondary">
                            <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.location}
                          </Typography>
                        </Grid>
                      </Grid>
                      <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                        <Chip
                          label={`${owner.totalDevicesRepaired} devices repaired`}
                          color="primary"
                          variant="outlined"
                          size="small"
                        />
                        <Chip
                          label={`${owner.totalOrders} active orders`}
                          color="secondary"
                          variant="outlined"
                          size="small"
                        />
                      </Box>
                    </Paper>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Orders */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Recent Orders
                </Typography>
                <List>
                  {recentOrders.map((order, index) => (
                    <React.Fragment key={order.id}>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#1976d2' }}>
                            {getStatusIcon(order.status)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                {order.customerName}
                              </Typography>
                              <Chip
                                label={order.status}
                                color={getStatusColor(order.status) as any}
                                size="small"
                              />
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2">
                                {order.deviceType} - {order.issue}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                Assigned to: {order.assignedTo}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                Order Date: {order.orderDate} | Est. Completion: {order.estimatedCompletion}
                              </Typography>
                            </Box>
                          }
                        />
                        {order.status === 'pending' && (
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleAcceptOrder(order.id)}
                            disabled={loading}
                            sx={{ ml: 2 }}
                          >
                            {loading ? <CircularProgress size={20} /> : 'Accept'}
                          </Button>
                        )}
                      </ListItem>
                      {index < recentOrders.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Notifications */}
        <Box sx={{ mt: 4 }}>
          <Alert severity="info" icon={<Notifications />}>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              New Order Alert
            </Typography>
            <Typography variant="body2">
              Order ORD005 for iPhone 14 screen repair has been assigned to Karthikeya. 
              Please review and accept the order.
            </Typography>
          </Alert>
        </Box>
      </Container>
    </Box>
  );
};

export default EnterpriseDashboard;
