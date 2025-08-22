import React, { useState } from 'react';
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
  Rating,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Alert,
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
  Edit,
  Add,
  Assessment,
  Work,
  AccessTime,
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
  experience: string;
  specialization: string[];
  workingHours: string;
  completionRate: number;
  averageRepairTime: string;
}

interface PerformanceMetrics {
  totalRevenue: number;
  monthlyGrowth: number;
  customerSatisfaction: number;
  averageRepairTime: string;
  completionRate: number;
  repeatCustomers: number;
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
    experience: '8 years',
    specialization: ['iPhone Repair', 'MacBook Repair', 'iPad Repair'],
    workingHours: '9:00 AM - 8:00 PM',
    completionRate: 98,
    averageRepairTime: '2-3 hours',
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
    experience: '6 years',
    specialization: ['Android Repair', 'Laptop Repair', 'Gaming Console Repair'],
    workingHours: '9:00 AM - 8:00 PM',
    completionRate: 95,
    averageRepairTime: '3-4 hours',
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
    experience: '7 years',
    specialization: ['Smartphone Repair', 'Tablet Repair', 'Smartwatch Repair'],
    workingHours: '10:00 AM - 7:00 PM',
    completionRate: 97,
    averageRepairTime: '2-3 hours',
  },
];

const performanceMetrics: PerformanceMetrics = {
  totalRevenue: 2500000,
  monthlyGrowth: 15.5,
  customerSatisfaction: 4.7,
  averageRepairTime: '2.5 hours',
  completionRate: 96.5,
  repeatCustomers: 78,
};

const EnterpriseDetails = () => {
  const [selectedOwner, setSelectedOwner] = useState<StoreOwner | null>(null);

  const handleCallOwner = (owner: StoreOwner) => {
    alert(`Calling ${owner.name} at ${owner.phone}`);
  };

  const handleMessageOwner = (owner: StoreOwner) => {
    alert(`Opening chat with ${owner.name}`);
  };

  const handleEditOwner = (owner: StoreOwner) => {
    alert(`Editing details for ${owner.name}`);
  };

  const handleAddOwner = () => {
    alert('Add new store owner functionality');
  };

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1976d2' }}>
            Enterprise Details
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Comprehensive overview of your enterprise operations and store owners
          </Typography>
        </Box>

        {/* Performance Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUp sx={{ fontSize: 40, color: '#1976d2', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      ₹{(performanceMetrics.totalRevenue / 100000).toFixed(1)}L
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Revenue
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" color="success.main" sx={{ fontWeight: 600 }}>
                  +{performanceMetrics.monthlyGrowth}% this month
                </Typography>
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
                      {performanceMetrics.customerSatisfaction}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Customer Rating
                    </Typography>
                  </Box>
                </Box>
                <Rating value={performanceMetrics.customerSatisfaction} readOnly size="small" />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AccessTime sx={{ fontSize: 40, color: '#ed6c02', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {performanceMetrics.averageRepairTime}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Avg. Repair Time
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
                  <CheckCircle sx={{ fontSize: 40, color: '#2e7d32', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {performanceMetrics.completionRate}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Completion Rate
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={performanceMetrics.completionRate} 
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Store Owners Details */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1976d2' }}>
                Store Owners
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddOwner}
                sx={{ bgcolor: '#1976d2' }}
              >
                Add Owner
              </Button>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Owner</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Performance</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Specialization</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {storeOwners.map((owner) => (
                    <TableRow key={owner.id}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar
                            src={owner.avatar}
                            sx={{ width: 50, height: 50, mr: 2, bgcolor: '#1976d2' }}
                          >
                            {owner.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {owner.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {owner.experience} experience
                            </Typography>
                            <Rating value={owner.rating} readOnly size="small" />
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2">
                            <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.phone}
                          </Typography>
                          <Typography variant="body2">
                            <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.email}
                          </Typography>
                          <Typography variant="body2">
                            <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                            {owner.location}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {owner.totalDevicesRepaired} devices repaired
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {owner.totalOrders} active orders
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {owner.completionRate}% completion rate
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Avg: {owner.averageRepairTime}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5} flexWrap="wrap">
                          {owner.specialization.map((spec, index) => (
                            <Chip
                              key={index}
                              label={spec}
                              size="small"
                              variant="outlined"
                              sx={{ mb: 0.5 }}
                            />
                          ))}
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={owner.isOnline ? 'Online' : 'Offline'}
                          color={owner.isOnline ? 'success' : 'default'}
                          size="small"
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {owner.workingHours}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <IconButton
                            onClick={() => handleCallOwner(owner)}
                            sx={{ color: '#1976d2' }}
                            size="small"
                          >
                            <Call />
                          </IconButton>
                          <IconButton
                            onClick={() => handleMessageOwner(owner)}
                            sx={{ color: '#1976d2' }}
                            size="small"
                          >
                            <Message />
                          </IconButton>
                          <IconButton
                            onClick={() => handleEditOwner(owner)}
                            sx={{ color: '#1976d2' }}
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Enterprise Information */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Enterprise Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#1976d2' }}>
                        <Business />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary="E-LOOP Enterprise"
                      secondary="Leading electronic device repair and recycling company"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#2e7d32' }}>
                        <LocationOn />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary="Headquarters"
                      secondary="Hyderabad, Telangana, India"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#ed6c02' }}>
                        <Work />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary="Established"
                      secondary="2018"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#f59e0b' }}>
                        <Group />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary="Total Employees"
                      secondary={`${storeOwners.length} Store Owners + Support Staff`}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Key Achievements
                </Typography>
                <Stack spacing={2}>
                  <Paper sx={{ p: 2, border: '1px solid #e0e0e0' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      {storeOwners.reduce((sum, owner) => sum + owner.totalDevicesRepaired, 0)}+
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Devices Successfully Repaired
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, border: '1px solid #e0e0e0' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#2e7d32' }}>
                      {performanceMetrics.repeatCustomers}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Repeat Customer Rate
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, border: '1px solid #e0e0e0' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#ed6c02' }}>
                      24/7
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Customer Support Available
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, border: '1px solid #e0e0e0' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#f59e0b' }}>
                      100%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Warranty on All Repairs
                    </Typography>
                  </Paper>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Notifications */}
        <Box sx={{ mt: 4 }}>
          <Alert severity="info" icon={<Notifications />}>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              Performance Update
            </Typography>
            <Typography variant="body2">
              Your enterprise has achieved 96.5% completion rate this month, exceeding the target of 95%. 
              Great work by all store owners!
            </Typography>
          </Alert>
        </Box>
      </Container>
    </Box>
  );
};

export default EnterpriseDetails;
