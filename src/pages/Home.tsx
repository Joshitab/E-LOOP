import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Container,
  Paper,
  Chip,
  Stack,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  IconButton,
  Rating,
} from '@mui/material';
import {
  Build,
  Recycling,
  PhoneAndroid,
  ArrowForward,
  Star,
  Store,
  TrackChanges,
  LocationOn,
  Business,
} from '@mui/icons-material';

const services = [
  {
    title: 'Device Repair',
    description: 'Professional repair services for all your electronic devices. Our expert technicians ensure quality repairs with warranty.',
    icon: <Build sx={{ fontSize: 40, color: '#1976d2' }} />,
    image: '/images/repair.jpg',
    link: '/repair',
    features: ['Expert Technicians', 'Warranty Included', 'Fast Turnaround'],
    rating: 4.8,
    reviews: 1247,
  },
  {
    title: 'Device Refurbishment',
    description: 'Give your devices a second life with our refurbishment services. Quality guaranteed with extended warranty.',
    icon: <PhoneAndroid sx={{ fontSize: 40, color: '#2e7d32' }} />,
    image: '/images/refurbish.jpg',
    link: '/refurbish',
    features: ['Quality Tested', 'Extended Warranty', 'Cost Effective'],
    rating: 4.9,
    reviews: 892,
  },
  {
    title: 'E-Waste Recycling',
    description: 'Responsibly dispose of your electronic waste. We ensure environmentally friendly processing and data security.',
    icon: <Recycling sx={{ fontSize: 40, color: '#ed6c02' }} />,
    image: '/images/recycle.jpg',
    link: '/recycle',
    features: ['Eco-Friendly', 'Data Secure', 'Certified Process'],
    rating: 4.7,
    reviews: 1563,
  },
  {
    title: 'Service For Industry',
    description: 'Comprehensive B2B electronic device management solutions for businesses, corporations, and organizations across India.',
    icon: <Business sx={{ fontSize: 40, color: '#a855f7' }} />,
    image: '/images/industrial.jpg',
    link: '/service-for-industry',
    features: ['Bulk Processing', 'Enterprise Solutions', 'Corporate Support'],
    rating: 4.9,
    reviews: 234,
  },
];

const deviceTypes = [
  {
    title: 'Smartphones',
    image: '/images/smartphone.jpg',
    count: '2,847 devices',
  },
  {
    title: 'Laptops',
    image: '/images/laptop.jpg',
    count: '1,234 devices',
  },
  {
    title: 'Tablets',
    image: '/images/tablet.jpg',
    count: '956 devices',
  },
  {
    title: 'Desktop Computers',
    image: '/images/desktop.jpg',
    count: '743 devices',
  },
];



const Home = () => {
  const navigate = useNavigate();
  
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 400, md: 600 },
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(120deg, #0f3443 0%, #0a192f 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Neon SVG Curves */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 1,
            pointerEvents: 'none',
            background: `url("data:image/svg+xml,%3Csvg width='1920' height='600' viewBox='0 0 1920 600' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 400 Q480 500 960 400 T1920 400' stroke='%2300ffe7' stroke-width='6' stroke-linecap='round' filter='url(%23glow)'/%3E%3Cdefs%3E%3Cfilter id='glow' x='-20' y='380' width='1960' height='60' filterUnits='userSpaceOnUse'%3E%3CfeGaussianBlur stdDeviation='8' result='coloredBlur'/%3E%3CfeMerge%3E%3CfeMergeNode in='coloredBlur'/%3E%3CfeMergeNode in='SourceGraphic'/%3E%3C/feMerge%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            opacity: 0.7,
          }}
        />
        {/* Overlay for readability */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(10,25,47,0.7)',
            zIndex: 2,
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography 
                variant="h1" 
                component="h1" 
                gutterBottom
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 3,
                  color: 'white',
                  textShadow: '0 2px 16px rgba(0,0,0,0.5)',
                }}
              >
                Eloop Renewables
              </Typography>
              <Typography 
                variant="h5" 
                paragraph
                sx={{
                  fontSize: { xs: '1.125rem', md: '1.25rem' },
                  opacity: 1,
                  mb: 4,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.92)',
                  textShadow: '0 1px 8px rgba(0,0,0,0.4)',
                }}
              >
                Transform your electronic devices with our comprehensive repair, refurbishment, and recycling services. 
                Join thousands of satisfied customers in our mission for a sustainable future.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  component={RouterLink}
                  to="/all-functions"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    bgcolor: '#2563eb',
                    color: 'white',
                    '&:hover': {
                      bgcolor: '#1d4ed8',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Get Started
                </Button>
                <Button
                  component={RouterLink}
                  to="/store-locator"
                  variant="outlined"
                  size="large"
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Find Store
                </Button>
              </Stack>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  width: { xs: 260, sm: 320 },
                  height: { xs: 260, sm: 320 },
                  mx: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255,255,255,0.04)',
                  borderRadius: 6,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
                  p: 0,
                }}
              >
                {/* Tablet - Top Left */}
                <Box
                  component="img"
                  src="/images/tablet.jpg"
                  alt="Tablet"
                  sx={{
                    width: { xs: 100, sm: 120 },
                    height: { xs: 100, sm: 120 },
                    borderRadius: 4,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                    position: 'absolute',
                    left: { xs: 18, sm: 24 },
                    top: { xs: 18, sm: 24 },
                    objectFit: 'cover',
                    zIndex: 1,
                  }}
                />
                {/* Smartphone - Top Right */}
                <Box
                  component="img"
                  src="/images/smartphone.jpg"
                  alt="Smartphone"
                  sx={{
                    width: { xs: 85, sm: 100 },
                    height: { xs: 100, sm: 120 },
                    borderRadius: 4,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                    position: 'absolute',
                    right: { xs: 18, sm: 24 },
                    top: { xs: 18, sm: 24 },
                    objectFit: 'cover',
                    zIndex: 1,
                  }}
                />
                {/* Laptop - Bottom Left */}
                <Box
                  component="img"
                  src="/images/laptop.jpg"
                  alt="Laptop"
                  sx={{
                    width: { xs: 120, sm: 150 },
                    height: { xs: 85, sm: 100 },
                    borderRadius: 4,
                    boxShadow: '0 2px 12px rgba(0,0,0,0.13)',
                    position: 'absolute',
                    left: { xs: 18, sm: 24 },
                    bottom: { xs: 18, sm: 24 },
                    objectFit: 'cover',
                    zIndex: 1,
                  }}
                />
                {/* Accessories - Bottom Right */}
                <Box
                  component="img"
                  src="/images/hero-devices.png"
                  alt="Accessories"
                  sx={{
                    width: { xs: 85, sm: 100 },
                    height: { xs: 85, sm: 100 },
                    borderRadius: 4,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.10)',
                    position: 'absolute',
                    right: { xs: 18, sm: 24 },
                    bottom: { xs: 18, sm: 24 },
                    objectFit: 'contain',
                    zIndex: 1,
                  }}
                />
                {/* Smartwatch - Centered over grid */}
                <Box
                  component="img"
                  src="/images/smartwatch.jpg"
                  alt="Smartwatch"
                  sx={{
                    width: { xs: 52, sm: 64 },
                    height: { xs: 52, sm: 64 },
                    borderRadius: '50%',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.10)',
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2,
                    objectFit: 'cover',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Quick Actions Section */}
      <Box sx={{ py: 6, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, color: '#1e293b' }}>
              Quick Actions
            </Typography>
            <Typography variant="h6" sx={{ color: '#64748b', mb: 0 }}>
              Access your account and track your orders instantly
            </Typography>
          </Box>
          
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(37, 99, 235, 0.15)',
                  },
                }}
                onClick={() => navigate('/shop')}
              >
                <Box sx={{ mb: 2 }}>
                  <Store sx={{ fontSize: 48, color: '#1976d2' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Shop Now
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Browse our latest devices and accessories
                </Typography>
              </Card>
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(16, 185, 129, 0.15)',
                  },
                }}
                onClick={() => navigate('/order-tracking')}
              >
                <Box sx={{ mb: 2 }}>
                  <TrackChanges sx={{ fontSize: 48, color: '#2e7d32' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Track Orders
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Monitor your order status and progress
                </Typography>
              </Card>
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(245, 158, 11, 0.15)',
                  },
                }}
                onClick={() => navigate('/repair')}
              >
                <Box sx={{ mb: 2 }}>
                  <Build sx={{ fontSize: 48, color: '#f59e0b' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Device Repair
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Get your devices repaired professionally
                </Typography>
              </Card>
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(168, 85, 247, 0.15)',
                  },
                }}
                onClick={() => navigate('/service-for-industry')}
              >
                <Box sx={{ mb: 2 }}>
                  <Business sx={{ fontSize: 48, color: '#a855f7' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Service For Industry
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  B2B solutions for enterprise clients
                </Typography>
              </Card>
            </Grid>            

            
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(168, 85, 247, 0.15)',
                  },
                }}
                onClick={() => navigate('/store-locator')}
              >
                <Box sx={{ mb: 2 }}>
                  <LocationOn sx={{ fontSize: 48, color: '#a855f7' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Find Store
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Locate our nearest service center
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Box sx={{ py: 8, background: 'linear-gradient(120deg, #1976d2 0%, #2e7d32 100%)', color: 'white', boxShadow: '0 4px 24px 0 rgba(25, 118, 210, 0.15)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip 
              label="Our Services" 
              color="secondary" 
              sx={{ fontWeight: 700, fontSize: '1rem', color: '#fff', bgcolor: 'rgba(0,0,0,0.18)' }} 
            />
            <Typography variant="h2" sx={{ fontWeight: 800, color: 'white', mb: 2, textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
              What We Offer
            </Typography>
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.92)', mb: 0 }}>
              Comprehensive solutions for all your electronic needs
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {services.map((service) => (
              <Grid item xs={12} md={4} key={service.title}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'visible',
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <Box
                      component="img"
                      height="240"
                      src={service.image}
                      alt={service.title}
                      sx={{ objectFit: 'cover', width: '100%' }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <Star sx={{ fontSize: 16, color: '#fbbf24' }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {service.rating}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        ({service.reviews})
                      </Typography>
                    </Box>
                  </Box>
                  
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ mr: 2 }}>
                        {service.icon}
                      </Box>
                      <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                        {service.title}
                      </Typography>
                    </Box>
                    
                    <Typography paragraph sx={{ color: 'text.secondary', mb: 3 }}>
                      {service.description}
                    </Typography>
                    
                    <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap' }}>
                      {service.features.map((feature) => (
                        <Chip
                          key={feature}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.75rem' }}
                        />
                      ))}
                    </Stack>
                    
                    <Button
                      component={RouterLink}
                      to={service.link}
                      variant="contained"
                      fullWidth
                      endIcon={<ArrowForward />}
                      sx={{ mt: 'auto' }}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Device Types Section */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip 
              label="Device Types" 
              color="secondary" 
              sx={{ mb: 2, px: 2, py: 1, fontSize: '0.875rem' }}
            />
            <Typography variant="h2" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Devices We Handle
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              From smartphones to gaming consoles, we service all types of electronic devices
            </Typography>
          </Box>
          
          <Grid container spacing={3}>
            {deviceTypes.map((device) => (
              <Grid item xs={12} sm={6} md={4} key={device.title}>
                <Paper
                  sx={{
                    position: 'relative',
                    height: 280,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    '&:hover .device-overlay': {
                      opacity: 1,
                    },
                    '&:hover .device-image': {
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={device.image}
                    alt={device.title}
                    className="device-image"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease-in-out',
                    }}
                  />
                  <Box
                    className="device-overlay"
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
                      color: 'white',
                      p: 3,
                      opacity: 0,
                      transition: 'opacity 0.3s ease-in-out',
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {device.title}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {device.count} processed
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 12, background: 'linear-gradient(90deg, #1976d2 0%, #dc004e 100%)', color: 'white', boxShadow: '0 8px 32px 0 rgba(25, 118, 210, 0.2)' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" component="h2" gutterBottom sx={{ fontWeight: 700, color: 'white', textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" sx={{ opacity: 1, mb: 4, color: 'rgba(255,255,255,0.92)', textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}>
              Join thousands of customers who trust E-LOOP for their electronic device needs
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                component={RouterLink}
                to="/all-functions"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  py: 1.5,
                  px: 4,
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  bgcolor: '#1976d2',
                  color: 'white',
                  '&:hover': {
                    bgcolor: '#1565c0',
                  },
                }}
              >
                Explore Services
              </Button>
              <Button
                component={RouterLink}
                to="/store-locator"
                variant="outlined"
                size="large"
                sx={{
                  py: 1.5,
                  px: 4,
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Find Nearest Store
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 