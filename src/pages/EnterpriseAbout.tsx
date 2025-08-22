import React from 'react';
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
  ListItemIcon,
  Divider,
  Button,
  Alert,
  Rating,
} from '@mui/material';
import {
  Business,
  Phone,
  Email,
  LocationOn,
  Star,
  TrendingUp,
  CheckCircle,
  Support,
  Call,
  Message,
  EmojiEvents,
  Verified,
  Timeline,
  Group,
  Park,
  AutoAwesome,
  Lightbulb,
  Favorite,
} from '@mui/icons-material';

const EnterpriseAbout = () => {
  const missionValues = [
    {
      icon: <Park sx={{ fontSize: 40, color: '#2e7d32' }} />,
      title: 'Environmental Responsibility',
      description: 'Committed to reducing e-waste through responsible recycling and sustainable practices.',
    },
    {
      icon: <AutoAwesome sx={{ fontSize: 40, color: '#1976d2' }} />,
      title: 'Quality Service',
      description: 'Delivering exceptional repair services with the highest standards of quality and reliability.',
    },
    {
      icon: <Lightbulb sx={{ fontSize: 40, color: '#ed6c02' }} />,
      title: 'Innovation',
      description: 'Continuously improving our repair techniques and adopting the latest technology.',
    },
    {
      icon: <Favorite sx={{ fontSize: 40, color: '#f59e0b' }} />,
      title: 'Trust & Transparency',
      description: 'Building lasting relationships through honest communication and transparent pricing.',
    },
  ];

  const achievements = [
    {
      icon: <Star sx={{ fontSize: 40, color: '#1976d2' }} />,
      title: 'Best Repair Service 2023',
      description: 'Awarded by Tech Excellence Awards for outstanding customer service and repair quality.',
    },
    {
      icon: <Verified sx={{ fontSize: 40, color: '#2e7d32' }} />,
      title: 'ISO 9001 Certified',
      description: 'Certified for quality management systems ensuring consistent service delivery.',
    },
    {
      icon: <EmojiEvents sx={{ fontSize: 40, color: '#ed6c02' }} />,
      title: 'Customer Choice Award',
      description: 'Recognized as the most trusted repair service provider by customer votes.',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: '#f59e0b' }} />,
      title: 'Rapid Growth',
      description: 'Expanded from 1 store to 5 locations across Hyderabad in just 3 years.',
    },
  ];

  const teamMembers = [
    {
      name: 'Karthikeya',
      role: 'Senior Repair Specialist',
      experience: '8 years',
      specialization: ['iPhone Repair', 'MacBook Repair', 'iPad Repair'],
      avatar: '/images/karthikeya.jpg',
      phone: '+91 98765 43210',
      email: 'karthikeya@eloop.com',
      rating: 4.8,
      totalRepairs: 1247,
    },
    {
      name: 'Lokesh',
      role: 'Android & Gaming Expert',
      experience: '6 years',
      specialization: ['Android Repair', 'Laptop Repair', 'Gaming Console Repair'],
      avatar: '/images/lokesh.jpg',
      phone: '+91 98765 43211',
      email: 'lokesh@eloop.com',
      rating: 4.6,
      totalRepairs: 892,
    },
    {
      name: 'Rajesh',
      role: 'Smart Device Specialist',
      experience: '7 years',
      specialization: ['Smartphone Repair', 'Tablet Repair', 'Smartwatch Repair'],
      avatar: '/images/rajesh.jpg',
      phone: '+91 98765 43212',
      email: 'rajesh@eloop.com',
      rating: 4.7,
      totalRepairs: 1056,
    },
  ];

  const timeline = [
    {
      year: '2018',
      title: 'Founded E-LOOP',
      description: 'Started with a single store in Hyderabad with a vision to provide quality device repair services.',
    },
    {
      year: '2019',
      title: 'Expansion & Certification',
      description: 'Opened second location and received ISO 9001 certification for quality management.',
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched online booking system and mobile app for better customer experience.',
    },
    {
      year: '2021',
      title: 'E-Waste Initiative',
      description: 'Started comprehensive e-waste recycling program and environmental initiatives.',
    },
    {
      year: '2022',
      title: 'Award Recognition',
      description: 'Received multiple awards for best repair service and customer satisfaction.',
    },
    {
      year: '2023',
      title: 'Enterprise Growth',
      description: 'Expanded to 5 locations and introduced enterprise solutions for businesses.',
    },
  ];

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1976d2' }}>
            About E-LOOP Enterprise
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Leading the way in electronic device repair and sustainable e-waste management
          </Typography>
        </Box>

        {/* Mission & Vision */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Our Mission
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  To provide exceptional electronic device repair services while promoting environmental 
                  sustainability through responsible e-waste management. We strive to extend the life 
                  of electronic devices and reduce their environmental impact.
                </Typography>
                <Typography variant="body1">
                  Our commitment to quality, innovation, and customer satisfaction drives everything we do.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Our Vision
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  To become the most trusted and environmentally responsible electronic device repair 
                  and recycling enterprise in India, setting industry standards for quality, 
                  sustainability, and customer service.
                </Typography>
                <Typography variant="body1">
                  We envision a future where every electronic device gets a second chance, 
                  contributing to a more sustainable world.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Core Values */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2', textAlign: 'center' }}>
              Our Core Values
            </Typography>
            <Grid container spacing={3}>
              {missionValues.map((value, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Box sx={{ mb: 2 }}>
                      {value.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2', textAlign: 'center' }}>
              Our Achievements
            </Typography>
            <Grid container spacing={3}>
              {achievements.map((achievement, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Box sx={{ mb: 2 }}>
                      {achievement.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {achievement.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {achievement.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>

        {/* Team */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
              Our Expert Team
            </Typography>
            <Grid container spacing={3}>
              {teamMembers.map((member, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                    <Avatar
                      src={member.avatar}
                      sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: '#1976d2' }}
                    >
                      {member.name.charAt(0)}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {member.name}
                    </Typography>
                    <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mb: 1 }}>
                      {member.role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {member.experience} experience
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Rating value={member.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {member.rating}/5.0 • {member.totalRepairs} repairs
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={0.5} justifyContent="center" flexWrap="wrap" sx={{ mb: 2 }}>
                      {member.specialization.map((spec, idx) => (
                        <Chip
                          key={idx}
                          label={spec}
                          size="small"
                          variant="outlined"
                          sx={{ mb: 0.5 }}
                        />
                      ))}
                    </Stack>

                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                        {member.phone}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                        {member.email}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
              Our Journey
            </Typography>
            <Box sx={{ position: 'relative' }}>
              <Box
                sx={{
                  position: 'absolute',
                  left: '50%',
                  top: 0,
                  bottom: 0,
                  width: 2,
                  bgcolor: '#1976d2',
                  transform: 'translateX(-50%)',
                  display: { xs: 'none', md: 'block' },
                }}
              />
              <Grid container spacing={3}>
                {timeline.map((item, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Box
                      sx={{
                        position: 'relative',
                        p: 2,
                        bgcolor: 'background.paper',
                        borderRadius: 2,
                        border: '1px solid #e0e0e0',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: '50%',
                          width: 12,
                          height: 12,
                          bgcolor: '#1976d2',
                          borderRadius: '50%',
                          transform: 'translateY(-50%)',
                          display: { xs: 'none', md: 'block' },
                          ...(index % 2 === 0
                            ? { right: -6 }
                            : { left: -6 }),
                        },
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2', mb: 1 }}>
                        {item.year}
                      </Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                  Contact Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <Business sx={{ color: '#1976d2' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="E-LOOP Enterprise"
                      secondary="Leading electronic device repair and recycling company"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LocationOn sx={{ color: '#1976d2' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Headquarters"
                      secondary="Hyderabad, Telangana, India"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Phone sx={{ color: '#1976d2' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Customer Support"
                      secondary="+91 1800 123 4567"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Email sx={{ color: '#1976d2' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Email"
                      secondary="info@eloop.com"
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
                  Why Choose E-LOOP?
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#2e7d32' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Expert Technicians"
                      secondary="Certified professionals with years of experience"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#2e7d32' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Quality Guarantee"
                      secondary="100% warranty on all repairs and services"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#2e7d32' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Fast Service"
                      secondary="Most repairs completed within 2-4 hours"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#2e7d32' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Eco-Friendly"
                      secondary="Responsible e-waste recycling and disposal"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Call to Action */}
        <Box sx={{ mt: 4 }}>
          <Alert severity="info" icon={<Support />}>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              Ready to Experience Quality Service?
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Contact us today for all your electronic device repair needs. Our expert team is ready to help!
            </Typography>
            <Button
              variant="contained"
              startIcon={<Call />}
              sx={{ mr: 2, bgcolor: '#1976d2' }}
            >
              Call Now
            </Button>
            <Button
              variant="outlined"
              startIcon={<Message />}
              sx={{ borderColor: '#1976d2', color: '#1976d2' }}
            >
              Send Message
            </Button>
          </Alert>
        </Box>
      </Container>
    </Box>
  );
};

export default EnterpriseAbout;
