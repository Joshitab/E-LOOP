import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
  Chip,
  Stack,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import {
  Computer,
  PhoneAndroid,
  Laptop,
  Watch,
  Headphones,
  Build,
  CheckCircle,
  Phone,
  Email,
  Business,
  LocationOn,
} from '@mui/icons-material';



const deviceCategories = [
  {
    category: 'Computing Devices',
    icon: <Computer />,
    devices: ['Desktop Computers', 'Laptops', 'Tablets', 'Servers', 'Workstations'],
    color: '#2563eb',
  },
  {
    category: 'Mobile Devices',
    icon: <PhoneAndroid />,
    devices: ['Smartphones', 'Feature Phones', 'Smartwatches', 'Fitness Trackers'],
    color: '#10b981',
  },
  {
    category: 'Gaming Equipment',
    icon: <Laptop />,
    devices: ['Gaming Consoles', 'Gaming PCs', 'VR Headsets', 'Gaming Accessories'],
    color: '#f59e0b',
  },
  {
    category: 'Office Equipment',
    icon: <Build />,
    devices: ['Printers', 'Scanners', 'Copiers', 'Fax Machines', 'Projectors'],
    color: '#8b5cf6',
  },
  {
    category: 'Audio/Video',
    icon: <Headphones />,
    devices: ['Speakers', 'Headphones', 'Microphones', 'Cameras', 'Audio Systems'],
    color: '#ef4444',
  },
  {
    category: 'Medical Devices',
    icon: <Watch />,
    devices: ['Patient Monitors', 'Diagnostic Equipment', 'Medical Tablets', 'Health Trackers'],
    color: '#06b6d4',
  },
];

const ServiceForIndustry = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = React.useState('');
  const [companyLocation, setCompanyLocation] = React.useState('');
  const [isFormSubmitted, setIsFormSubmitted] = React.useState(false);
  const [showForm, setShowForm] = React.useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName.trim() && companyLocation.trim()) {
      setIsFormSubmitted(true);
      setShowForm(false);
    }
  };

  const handleReset = () => {
    setCompanyName('');
    setCompanyLocation('');
    setIsFormSubmitted(false);
    setShowForm(true);
  };

  const handleDeviceClick = (deviceName: string) => {
    navigate('/device-details', {
      state: {
        deviceName,
        companyName,
        companyLocation
      }
    });
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip 
            label="Industrial Services" 
            color="primary" 
            sx={{ mb: 2, px: 2, py: 1, fontSize: '0.875rem' }}
          />
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#2563eb' }}>
            Service For Industry
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
            Comprehensive electronic device management solutions for businesses, corporations, and organizations across India
          </Typography>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              background: 'linear-gradient(135deg, #f3e8ff 0%, #d1fae5 100%)',
              borderRadius: 4,
              border: '1px solid #e2e8f0'
            }}
          >
                         <Grid container spacing={4} alignItems="center">
               <Grid item xs={12}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
                  Why Choose E-LOOP for Industrial Services?
                </Typography>
                <List>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#10b981' }} />
                    </ListItemIcon>
                    <ListItemText primary="Bulk processing capabilities for large-scale operations" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#10b981' }} />
                    </ListItemIcon>
                    <ListItemText primary="Certified data security and destruction protocols" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#10b981' }} />
                    </ListItemIcon>
                    <ListItemText primary="Compliance with environmental regulations" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#10b981' }} />
                    </ListItemIcon>
                    <ListItemText primary="Dedicated account managers for enterprise clients" />
                  </ListItem>
                </List>
              </Grid>
              
            </Grid>
          </Paper>
        </Box>

        {/* Company Information Form */}
        {showForm && (
          <Box sx={{ mb: 8 }}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 4, 
                background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
                borderRadius: 4,
                border: '1px solid #e2e8f0'
              }}
            >
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#2563eb', mb: 2 }}>
                  Tell Us About Your Company
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b', maxWidth: 600, mx: 'auto' }}>
                  Please provide your company details so we can better understand your requirements and provide personalized service recommendations.
                </Typography>
              </Box>

              <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto' }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                      variant="outlined"
                      placeholder="Enter your company name"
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
                      label="Company Location"
                      value={companyLocation}
                      onChange={(e) => setCompanyLocation(e.target.value)}
                      required
                      variant="outlined"
                      placeholder="Enter your company location"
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
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={!companyName.trim() || !companyLocation.trim()}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1rem',
                          fontWeight: 600,
                          bgcolor: '#2563eb',
                          '&:hover': {
                            bgcolor: '#1d4ed8',
                          },
                          '&:disabled': {
                            bgcolor: '#cbd5e1',
                            color: '#64748b',
                          },
                        }}
                      >
                        Continue
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Box>
        )}

        {/* Success Message */}
        {isFormSubmitted && (
          <Box sx={{ mb: 8 }}>
            <Alert 
              severity="success" 
              sx={{ 
                mb: 3,
                '& .MuiAlert-message': {
                  fontSize: '1rem',
                }
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Thank you, {companyName}!
              </Typography>
              <Typography variant="body1">
                We've received your information from {companyLocation}. Our team will review your requirements and get back to you with personalized service recommendations.
              </Typography>
            </Alert>
            
          </Box>
        )}

        {/* Device Categories Section - Only shown after company form submission */}
        {isFormSubmitted && (
          <Box sx={{ mb: 8 }}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 600, textAlign: 'center', mb: 4 }}>
              Device Categories We Service
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, color: '#64748b' }}>
              Click on any specific device below to specify your requirements
            </Typography>
            <Grid container spacing={3}>
              {deviceCategories.map((category) => (
                <Grid item xs={12} sm={6} md={4} key={category.category}>
                  <Card 
                    sx={{ 
                      height: '100%', 
                      transition: 'transform 0.2s', 
                      '&:hover': { 
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 32px rgba(11, 9, 9, 0.12)',
                      }
                    }}
                  >
                    <CardContent sx={{ textAlign: 'center', p: 3 }}>
                      <Avatar 
                        sx={{ 
                          width: 60, 
                          height: 60, 
                          mx: 'auto', 
                          mb: 2, 
                          bgcolor: category.color,
                          color: 'white'
                        }}
                      >
                        {category.icon}
                      </Avatar>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        {category.category}
                      </Typography>
                      <Stack spacing={1}>
                        {category.devices.map((device) => (
                          <Chip
                            key={device}
                            label={device}
                            size="small"
                            variant="outlined"
                            sx={{ 
                              fontSize: '0.75rem',
                              cursor: 'pointer',
                              '&:hover': {
                                bgcolor: category.color,
                                color: 'white',
                                transform: 'scale(1.05)',
                              },
                              transition: 'all 0.2s ease-in-out',
                            }}
                            onClick={() => handleDeviceClick(device)}
                          />
                        ))}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}





        {/* CTA Section */}
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 6, 
              background: 'linear-gradient(135deg, #2563eb 0%, #a21caf 100%)',
              color: 'white',
              borderRadius: 4
            }}
          >
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700, color: 'white' }}>
              Ready to Partner With Us?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
              Join our growing list of corporate clients and experience professional electronic device management
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Chip
                icon={<Phone />}
                label="Call: +91 8897999674"
                sx={{ 
                  bgcolor: 'rgba(255, 255, 255, 0.2)', 
                  color: 'white',
                  fontSize: '1rem',
                  py: 2
                }}
              />
              <Chip
                icon={<Email />}
                label="Email: corporate@e-loop.com"
                sx={{ 
                  bgcolor: 'rgba(255, 255, 255, 0.2)', 
                  color: 'white',
                  fontSize: '1rem',
                  py: 2
                }}
              />
            </Stack>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default ServiceForIndustry;
