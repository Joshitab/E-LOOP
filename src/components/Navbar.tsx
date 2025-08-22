import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  Switch,
  FormControlLabel,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingBag,
  Build,
  Recycling,
  Store,
  Notifications,
  ShoppingCart,
  Person,
  Logout,
  Business,
  Dashboard,
  Assessment,
  Info,
  Phone,
  Email,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isEnterpriseMode, setIsEnterpriseMode] = useState(false);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    handleMenuClose();
  };

  const handleModeToggle = () => {
    setIsEnterpriseMode(!isEnterpriseMode);
  };

  return (
    <AppBar 
      position="sticky" 
      sx={{
        background: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        color: '#212121',
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
      }}
      elevation={1}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ py: 1, px: { xs: 1, sm: 2 } }}>
          {/* Logo */}
          <Typography
            variant="h4"
            component={RouterLink}
            to="/"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              textDecoration: 'none',
              color: '#1976d2',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '2rem' },
              '&:hover': {
                color: '#1565c0',
              },
              transition: 'color 0.2s ease-in-out',
            }}
          >
            E-LOOP
          </Typography>

          {/* Mode Toggle */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', mx: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={isEnterpriseMode}
                  onChange={handleModeToggle}
                  color="primary"
                />
              }
              label={isEnterpriseMode ? "E-ENTERPRISE" : "E-USER"}
              sx={{ 
                '& .MuiFormControlLabel-label': {
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: '#1976d2',
                }
              }}
            />
          </Box>

          {/* Desktop Menu */}
          <Box sx={{ 
            display: { xs: 'none', md: 'flex' },
            gap: 1,
            alignItems: 'center',
            ml: 'auto'
          }}>
            {isEnterpriseMode ? (
              // E-ENTERPRISE Menu
              <>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/enterprise-dashboard"
                  startIcon={<Dashboard sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Dashboard
                </Button>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/enterprise-details"
                  startIcon={<Business sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Details
                </Button>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/enterprise-ratings"
                  startIcon={<Assessment sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Ratings
                </Button>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/enterprise-about"
                  startIcon={<Info sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  About
                </Button>
              </>
            ) : (
              // E-USER Menu
              <>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/"
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Home
                </Button>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/shop"
                  startIcon={<ShoppingBag sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Shop
                </Button>
                <Button
                  color="inherit"
                  component={RouterLink as any}
                  to="/sell-device"
                  sx={{
                    color: '#616161',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                    transition: 'all 0.2s ease-in-out',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  Sell Device
                </Button>
                {isAuthenticated ? (
                  <>
                    <Button
                      color="inherit"
                      component={RouterLink as any}
                      to="/refurbish"
                      startIcon={<Build sx={{ fontSize: 18 }} />}
                      sx={{
                        color: '#616161',
                        fontWeight: 500,
                        '&:hover': {
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                        },
                        transition: 'all 0.2s ease-in-out',
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                      }}
                    >
                      Refurbish
                    </Button>
                    <Button
                      color="inherit"
                      component={RouterLink as any}
                      to="/repair"
                      startIcon={<Build sx={{ fontSize: 18 }} />}
                      sx={{
                        color: '#616161',
                        fontWeight: 500,
                        '&:hover': {
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                        },
                        transition: 'all 0.2s ease-in-out',
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                      }}
                    >
                      Repair
                    </Button>
                    <Button
                      color="inherit"
                      component={RouterLink as any}
                      to="/recycle"
                      startIcon={<Recycling sx={{ fontSize: 18 }} />}
                      sx={{
                        color: '#616161',
                        fontWeight: 500,
                        '&:hover': {
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                        },
                        transition: 'all 0.2s ease-in-out',
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                      }}
                    >
                      Recycle
                    </Button>
                    <Button
                      color="inherit"
                      component={RouterLink as any}
                      to="/service-for-industry"
                      startIcon={<Store sx={{ fontSize: 18 }} />}
                      sx={{
                        color: '#616161',
                        fontWeight: 500,
                        '&:hover': {
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                        },
                        transition: 'all 0.2s ease-in-out',
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                      }}
                    >
                      Industrial
                    </Button>
                    <Button
                      color="inherit"
                      component={RouterLink as any}
                      to="/store-locator"
                      startIcon={<Store sx={{ fontSize: 18 }} />}
                      sx={{
                        color: '#616161',
                        fontWeight: 500,
                        '&:hover': {
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                        },
                        transition: 'all 0.2s ease-in-out',
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                      }}
                    >
                      Find Store
                    </Button>
                  </>
                ) : null}
              </>
            )}
          </Box>

          {/* Right side actions */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
            {isAuthenticated ? (
              <>
                <IconButton
                  sx={{
                    color: '#757575',
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                  }}
                  onClick={() => setNotificationOpen(true)}
                >
                  <Badge badgeContent={3} color="error">
                    <Notifications />
                  </Badge>
                </IconButton>
                <IconButton
                  sx={{
                    color: '#757575',
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                  }}
                  onClick={() => navigate('/cart')}
                >
                  <Badge badgeContent={cartCount} color="secondary">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
                <IconButton
                  onClick={(e) => setAnchorEl(e.currentTarget)}
                  sx={{
                    color: '#757575',
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2',
                    },
                  }}
                >
                  <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976d2' }}>
                    {user?.name?.charAt(0) || 'U'}
                  </Avatar>
                </IconButton>
              </>
            ) : (
              <Button
                component={RouterLink}
                to="/auth"
                variant="contained"
                sx={{
                  bgcolor: '#1976d2',
                  color: 'white',
                  '&:hover': {
                    bgcolor: '#1565c0',
                  },
                }}
              >
                Login
              </Button>
            )}
          </Box>

          {/* Mobile menu button */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto' }}
            onClick={() => setMobileMenuOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          },
        }}
      >
        <MenuItem onClick={() => { navigate('/profile'); handleMenuClose(); }}>
          <ListItemIcon>
            <Person fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        PaperProps={{
          sx: { width: 280 },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#1976d2' }}>
            Menu
          </Typography>
          
          {/* Mode Toggle for Mobile */}
          <FormControlLabel
            control={
              <Switch
                checked={isEnterpriseMode}
                onChange={handleModeToggle}
                color="primary"
              />
            }
            label={isEnterpriseMode ? "E-ENTERPRISE" : "E-USER"}
            sx={{ mb: 2 }}
          />

          <List>
            {isEnterpriseMode ? (
              // E-ENTERPRISE Mobile Menu
              <>
                <ListItem button component={RouterLink} to="/enterprise-dashboard">
                  <ListItemIcon><Dashboard /></ListItemIcon>
                  <ListItemText primary="Dashboard" />
                </ListItem>
                <ListItem button component={RouterLink} to="/enterprise-details">
                  <ListItemIcon><Business /></ListItemIcon>
                  <ListItemText primary="Details" />
                </ListItem>
                <ListItem button component={RouterLink} to="/enterprise-ratings">
                  <ListItemIcon><Assessment /></ListItemIcon>
                  <ListItemText primary="Ratings" />
                </ListItem>
                <ListItem button component={RouterLink} to="/enterprise-about">
                  <ListItemIcon><Info /></ListItemIcon>
                  <ListItemText primary="About" />
                </ListItem>
              </>
            ) : (
              // E-USER Mobile Menu
              <>
                <ListItem button component={RouterLink} to="/">
                  <ListItemText primary="Home" />
                </ListItem>
                <ListItem button component={RouterLink} to="/shop">
                  <ListItemIcon><ShoppingBag /></ListItemIcon>
                  <ListItemText primary="Shop" />
                </ListItem>
                <ListItem button component={RouterLink} to="/sell-device">
                  <ListItemText primary="Sell Device" />
                </ListItem>
                {isAuthenticated && (
                  <>
                    <ListItem button component={RouterLink} to="/refurbish">
                      <ListItemIcon><Build /></ListItemIcon>
                      <ListItemText primary="Refurbish" />
                    </ListItem>
                    <ListItem button component={RouterLink} to="/repair">
                      <ListItemIcon><Build /></ListItemIcon>
                      <ListItemText primary="Repair" />
                    </ListItem>
                    <ListItem button component={RouterLink} to="/recycle">
                      <ListItemIcon><Recycling /></ListItemIcon>
                      <ListItemText primary="Recycle" />
                    </ListItem>
                    <ListItem button component={RouterLink} to="/service-for-industry">
                      <ListItemIcon><Store /></ListItemIcon>
                      <ListItemText primary="Industrial" />
                    </ListItem>
                    <ListItem button component={RouterLink} to="/store-locator">
                      <ListItemIcon><Store /></ListItemIcon>
                      <ListItemText primary="Find Store" />
                    </ListItem>
                  </>
                )}
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar; 