import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { Container, Grid, Typography, Stack } from '@mui/material';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Refurbish from './pages/Refurbish';
import Repair from './pages/Repair';
import Recycle from './pages/Recycle';
import StoreLocator from './pages/StoreLocator';
import AllFunctions from './pages/AllFunctions';
import Shop from './pages/Shop';
import Accessories from './pages/Accessories';
import SpareParts from './pages/SpareParts';
import SellDevice from './pages/SellDevice';
import CartPage from './pages/CartPage';
import BuyNow from './pages/BuyNow';
import ChangePassword from './pages/ChangePassword';
import NotificationPreferences from './pages/NotificationPreferences';
import OrderHistory from './pages/OrderHistory';
import OrderTracking from './pages/OrderTracking';
import ServiceForIndustry from './pages/ServiceForIndustry';
import DeviceDetails from './pages/DeviceDetails';
import Auth from './pages/Auth';
import EnterpriseDashboard from './pages/EnterpriseDashboard';
import EnterpriseDetails from './pages/EnterpriseDetails';
import EnterpriseRatings from './pages/EnterpriseRatings';
import EnterpriseAbout from './pages/EnterpriseAbout';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32',
      light: '#4caf50',
      dark: '#1b5e20',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9800',
      dark: '#e65100',
    },
    error: {
      main: '#d32f2f',
      light: '#ef5350',
      dark: '#c62828',
    },
    info: {
      main: '#0288d1',
      light: '#03a9f4',
      dark: '#01579b',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
      400: '#bdbdbd',
      500: '#9e9e9e',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      color: '#1976d2',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.3,
      color: '#1976d2',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
      lineHeight: 1.4,
      color: '#1976d2',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      color: '#212121',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      color: '#212121',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.4,
      color: '#212121',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: '#424242',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: '#616161',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '0.875rem',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          fontWeight: 600,
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.2s ease-in-out',
        },
        contained: {
          background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
          color: '#ffffff',
          '&:hover': {
            background: 'linear-gradient(45deg, #1565c0 30%, #1976d2 90%)',
          },
        },
        outlined: {
          borderWidth: '2px',
          borderColor: '#1976d2',
          color: '#1976d2',
          '&:hover': {
            borderWidth: '2px',
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            borderColor: '#1565c0',
            color: '#1565c0',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e0e0e0',
          background: '#ffffff',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.3s ease-in-out',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          background: '#ffffff',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#42a5f5',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#1976d2',
              borderWidth: '2px',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#757575',
            '&.Mui-focused': {
              color: '#1976d2',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          background: '#ffffff',
          color: '#212121',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: '#e3f2fd',
          color: '#1976d2',
          fontWeight: 600,
        },
      },
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/profile" />;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <CartProvider>
          <Router>
            <Box 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                minHeight: '100vh',
                backgroundColor: '#fafafa',
                backgroundImage: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                backgroundAttachment: 'fixed',
              }}
            >
              <Navbar />
              <Container 
                component="main" 
                maxWidth="lg" 
                sx={{ 
                  flexGrow: 1, 
                  py: 4,
                  px: { xs: 2, sm: 3 },
                  mt: { xs: 2, sm: 3 },
                  mb: { xs: 2, sm: 3 },
                }}
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/change-password" element={<ChangePassword />} />
                  <Route path="/notifications" element={<NotificationPreferences />} />
                  <Route path="/orders" element={<OrderHistory />} />
                  <Route path="/order-tracking" element={<OrderTracking />} />
                  <Route path="/service-for-industry" element={<ServiceForIndustry />} />
                  <Route path="/device-details" element={<DeviceDetails />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/shop/accessories" element={<Accessories />} />
                  <Route path="/shop/spare-parts" element={<SpareParts />} />
                  <Route path="/sell-device" element={<SellDevice />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/buy-now" element={<BuyNow />} />
                  <Route 
                    path="/refurbish" 
                    element={
                      <ProtectedRoute>
                        <Refurbish />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/repair" 
                    element={
                      <ProtectedRoute>
                        <Repair />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/recycle" 
                    element={
                      <ProtectedRoute>
                        <Recycle />
                      </ProtectedRoute>
                    } 
                  />
                  <Route path="/store-locator" element={<StoreLocator />} />
                  <Route path="/all-functions" element={<AllFunctions />} />
                  <Route path="/enterprise-dashboard" element={<EnterpriseDashboard />} />
                  <Route path="/enterprise-details" element={<EnterpriseDetails />} />
                  <Route path="/enterprise-ratings" element={<EnterpriseRatings />} />
                  <Route path="/enterprise-about" element={<EnterpriseAbout />} />
                </Routes>
              </Container>
              <Box
                component="footer"
                sx={{
                  py: 6,
                  px: 2,
                  mt: 'auto',
                  backgroundColor: '#1e293b',
                  color: 'white',
                }}
              >
                <Container maxWidth="lg">
                  <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#1976d2' }}>
                        E-LOOP
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                        Your trusted partner for sustainable electronic device solutions. 
                        We're committed to reducing e-waste and extending the life of your devices.
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box
                          component="a"
                          href="#"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            textDecoration: 'none',
                            '&:hover': {
                              bgcolor: '#1976d2',
                            },
                            transition: 'background-color 0.2s ease-in-out',
                          }}
                        >
                          📧
                        </Box>
                        <Box
                          component="a"
                          href="#"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            textDecoration: 'none',
                            '&:hover': {
                              bgcolor: '#1976d2',
                            },
                            transition: 'background-color 0.2s ease-in-out',
                          }}
                        >
                          📱
                        </Box>
                        <Box
                          component="a"
                          href="#"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            textDecoration: 'none',
                            '&:hover': {
                              bgcolor: '#1976d2',
                            },
                            transition: 'background-color 0.2s ease-in-out',
                          }}
                        >
                          💬
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Services
                      </Typography>
                      <Stack spacing={1}>
                        <Box component="a" href="/repair" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Device Repair
                        </Box>
                        <Box component="a" href="/refurbish" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Refurbishment
                        </Box>
                        <Box component="a" href="/recycle" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          E-Waste Recycling
                        </Box>
                        <Box component="a" href="/service-for-industry" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Service For Industry
                        </Box>
                        <Box component="a" href="/store-locator" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Store Locator
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Company
                      </Typography>
                      <Stack spacing={1}>
                        <Box component="a" href="/about" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          About Us
                        </Box>
                        <Box component="a" href="/careers" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Careers
                        </Box>
                        <Box component="a" href="/contact" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Contact
                        </Box>
                        <Box component="a" href="/blog" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Blog
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Support
                      </Typography>
                      <Stack spacing={1}>
                        <Box component="a" href="/help" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Help Center
                        </Box>
                        <Box component="a" href="/warranty" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Warranty
                        </Box>
                        <Box component="a" href="/tracking" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Track Repair
                        </Box>
                        <Box component="a" href="/faq" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          FAQ
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={2}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Legal
                      </Typography>
                      <Stack spacing={1}>
                        <Box component="a" href="/privacy" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Privacy Policy
                        </Box>
                        <Box component="a" href="/terms" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Terms of Service
                        </Box>
                        <Box component="a" href="/cookies" sx={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', '&:hover': { color: 'white' } }}>
                          Cookie Policy
                        </Box>
                      </Stack>
                    </Grid>
                  </Grid>
                  <Box
                    sx={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                      mt: 4,
                      pt: 4,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 2,
                    }}
                  >
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      © 2024 E-LOOP. All rights reserved.
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Made with ❤️ for a sustainable future
                    </Typography>
                  </Box>
                </Container>
              </Box>
            </Box>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App; 