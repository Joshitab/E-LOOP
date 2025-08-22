import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Grid, Card, CardContent, CardActions, Button, CardMedia, Container } from '@mui/material';
import { Build, Recycling, Store, PhoneAndroid } from '@mui/icons-material';

const functions = [
  {
    title: 'Device Repair',
    description: 'Professional repair services for all your electronic devices. Our expert technicians ensure quality repairs.',
    icon: <Build sx={{ fontSize: 40, color: 'primary.main' }} />, 
    image: '/images/repair.jpg',
    link: '/repair',
  },
  {
    title: 'Device Refurbishment',
    description: 'Give your devices a second life with our refurbishment services. Quality guaranteed.',
    icon: <PhoneAndroid sx={{ fontSize: 40, color: 'primary.main' }} />, 
    image: '/images/refurbish.jpg',
    link: '/refurbish',
  },
  {
    title: 'E-Waste Recycling',
    description: 'Responsibly dispose of your electronic waste. We ensure environmentally friendly processing.',
    icon: <Recycling sx={{ fontSize: 40, color: 'primary.main' }} />, 
    image: '/images/recycle.jpg',
    link: '/recycle',
  },
  {
    title: 'Store Locator',
    description: 'Find the nearest E-LOOP store to access our services in person.',
    icon: <Store sx={{ fontSize: 40, color: 'primary.main' }} />, 
    image: '/images/hero-bg.jpg',
    link: '/store-locator',
  },
];

const AllFunctions = () => {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h1" gutterBottom textAlign="center">
          Explore Our Services
        </Typography>
        <Typography variant="h6" color="text.secondary" textAlign="center" mb={6}>
          Choose from our range of professional electronic services
        </Typography>
        <Grid container spacing={4}>
          {functions.map((func) => (
            <Grid item xs={12} md={6} key={func.title}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-8px)' } }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={func.image}
                  alt={func.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    {func.icon}
                    <Typography variant="h5" component="h2" sx={{ ml: 1 }}>
                      {func.title}
                    </Typography>
                  </Box>
                  <Typography color="text.secondary">{func.description}</Typography>
                </CardContent>
                <CardActions>
                  <Button
                    component={RouterLink}
                    to={func.link}
                    variant="contained"
                    fullWidth
                  >
                    Go to {func.title}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AllFunctions; 