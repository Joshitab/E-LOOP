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
  Tabs,
  Tab,
} from '@mui/material';
import {
  Star,
  TrendingUp,
  Group,
  CheckCircle,
  Schedule,
  Notifications,
  ThumbUp,
  ThumbDown,
  Comment,
  Business,
  Build,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material';

interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  deviceType: string;
  serviceType: string;
  storeOwner: string;
  helpful: number;
  notHelpful: number;
}

interface StoreOwnerRating {
  id: string;
  name: string;
  avatar: string;
  overallRating: number;
  totalReviews: number;
  averageRating: number;
  ratingBreakdown: {
    fiveStar: number;
    fourStar: number;
    threeStar: number;
    twoStar: number;
    oneStar: number;
  };
  recentReviews: Review[];
}

const storeOwnerRatings: StoreOwnerRating[] = [
  {
    id: '1',
    name: 'Karthikeya',
    avatar: '/images/karthikeya.jpg',
    overallRating: 4.8,
    totalReviews: 1247,
    averageRating: 4.8,
    ratingBreakdown: {
      fiveStar: 850,
      fourStar: 280,
      threeStar: 80,
      twoStar: 25,
      oneStar: 12,
    },
    recentReviews: [
      {
        id: '1',
        customerName: 'John Doe',
        rating: 5,
        comment: 'Excellent service! Karthikeya fixed my iPhone screen in just 2 hours. Very professional and knowledgeable.',
        date: '2024-01-15',
        deviceType: 'iPhone 13',
        serviceType: 'Screen Replacement',
        storeOwner: 'Karthikeya',
        helpful: 15,
        notHelpful: 0,
      },
      {
        id: '2',
        customerName: 'Sarah Wilson',
        rating: 4,
        comment: 'Good service, but took a bit longer than expected. The repair quality is excellent though.',
        date: '2024-01-14',
        deviceType: 'MacBook Pro',
        serviceType: 'Keyboard Replacement',
        storeOwner: 'Karthikeya',
        helpful: 8,
        notHelpful: 2,
      },
    ],
  },
  {
    id: '2',
    name: 'Lokesh',
    avatar: '/images/lokesh.jpg',
    overallRating: 4.6,
    totalReviews: 892,
    averageRating: 4.6,
    ratingBreakdown: {
      fiveStar: 580,
      fourStar: 220,
      threeStar: 60,
      twoStar: 20,
      oneStar: 12,
    },
    recentReviews: [
      {
        id: '3',
        customerName: 'Mike Johnson',
        rating: 5,
        comment: 'Lokesh is amazing! Fixed my Samsung Galaxy battery issue quickly and efficiently.',
        date: '2024-01-15',
        deviceType: 'Samsung Galaxy S21',
        serviceType: 'Battery Replacement',
        storeOwner: 'Lokesh',
        helpful: 12,
        notHelpful: 0,
      },
      {
        id: '4',
        customerName: 'Emily Brown',
        rating: 4,
        comment: 'Good service, professional approach. Would recommend to others.',
        date: '2024-01-13',
        deviceType: 'iPad Air',
        serviceType: 'Charging Port Repair',
        storeOwner: 'Lokesh',
        helpful: 6,
        notHelpful: 1,
      },
    ],
  },
  {
    id: '3',
    name: 'Rajesh',
    avatar: '/images/rajesh.jpg',
    overallRating: 4.7,
    totalReviews: 1056,
    averageRating: 4.7,
    ratingBreakdown: {
      fiveStar: 720,
      fourStar: 250,
      threeStar: 70,
      twoStar: 10,
      oneStar: 6,
    },
    recentReviews: [
      {
        id: '5',
        customerName: 'David Lee',
        rating: 5,
        comment: 'Rajesh did an excellent job repairing my smartwatch. Very skilled technician!',
        date: '2024-01-14',
        deviceType: 'Apple Watch',
        serviceType: 'Screen Repair',
        storeOwner: 'Rajesh',
        helpful: 18,
        notHelpful: 0,
      },
      {
        id: '6',
        customerName: 'Lisa Chen',
        rating: 5,
        comment: 'Outstanding service! Fixed my tablet charging issue in no time.',
        date: '2024-01-12',
        deviceType: 'iPad Pro',
        serviceType: 'Charging Port Repair',
        storeOwner: 'Rajesh',
        helpful: 10,
        notHelpful: 0,
      },
    ],
  },
];

const EnterpriseRatings = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedOwner, setSelectedOwner] = useState<StoreOwnerRating | null>(null);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const handleOwnerSelect = (owner: StoreOwnerRating) => {
    setSelectedOwner(owner);
  };

  const calculateOverallRating = () => {
    const totalRating = storeOwnerRatings.reduce((sum, owner) => sum + owner.overallRating, 0);
    return (totalRating / storeOwnerRatings.length).toFixed(1);
  };

  const calculateTotalReviews = () => {
    return storeOwnerRatings.reduce((sum, owner) => sum + owner.totalReviews, 0);
  };

  const getRatingPercentage = (count: number, total: number) => {
    return Math.round((count / total) * 100);
  };

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1976d2' }}>
            Enterprise Ratings & Reviews
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Customer feedback and performance ratings for all store owners
          </Typography>
        </Box>

        {/* Overall Enterprise Rating */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ fontWeight: 700, color: '#1976d2' }}>
                    {calculateOverallRating()}
                  </Typography>
                  <Rating value={parseFloat(calculateOverallRating())} readOnly size="large" />
                  <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
                    {calculateTotalReviews()} total reviews
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Rating Distribution
                </Typography>
                <Stack spacing={1}>
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const totalReviews = calculateTotalReviews();
                    const starCount = storeOwnerRatings.reduce((sum, owner) => {
                      const breakdown = owner.ratingBreakdown;
                      switch (stars) {
                        case 5: return sum + breakdown.fiveStar;
                        case 4: return sum + breakdown.fourStar;
                        case 3: return sum + breakdown.threeStar;
                        case 2: return sum + breakdown.twoStar;
                        case 1: return sum + breakdown.oneStar;
                        default: return sum;
                      }
                    }, 0);
                    const percentage = getRatingPercentage(starCount, totalReviews);
                    
                    return (
                      <Box key={stars} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 80 }}>
                          <Typography variant="body2" sx={{ mr: 1 }}>
                            {stars}★
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            ({starCount})
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={percentage}
                          sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="body2" sx={{ minWidth: 40 }}>
                          {percentage}%
                        </Typography>
                      </Box>
                    );
                  })}
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={selectedTab} onChange={handleTabChange}>
            <Tab label="Store Owners" />
            <Tab label="Recent Reviews" />
            <Tab label="Performance Analysis" />
          </Tabs>
        </Box>

        {/* Tab Content */}
        {selectedTab === 0 && (
          <Grid container spacing={3}>
            {storeOwnerRatings.map((owner) => (
              <Grid item xs={12} md={6} lg={4} key={owner.id}>
                <Card 
                  sx={{ 
                    height: '100%',
                    cursor: 'pointer',
                    '&:hover': { boxShadow: 4 },
                    border: selectedOwner?.id === owner.id ? '2px solid #1976d2' : '1px solid #e0e0e0'
                  }}
                  onClick={() => handleOwnerSelect(owner)}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar
                        src={owner.avatar}
                        sx={{ width: 60, height: 60, mr: 2, bgcolor: '#1976d2' }}
                      >
                        {owner.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {owner.name}
                        </Typography>
                        <Rating value={owner.overallRating} readOnly size="small" />
                        <Typography variant="body2" color="text.secondary">
                          {owner.totalReviews} reviews
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2' }}>
                        {owner.overallRating}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Average Rating
                      </Typography>
                    </Box>

                    <Stack spacing={1}>
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const breakdown = owner.ratingBreakdown;
                        let count = 0;
                        switch (stars) {
                          case 5: count = breakdown.fiveStar; break;
                          case 4: count = breakdown.fourStar; break;
                          case 3: count = breakdown.threeStar; break;
                          case 2: count = breakdown.twoStar; break;
                          case 1: count = breakdown.oneStar; break;
                        }
                        const percentage = getRatingPercentage(count, owner.totalReviews);
                        
                        return (
                          <Box key={stars} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ minWidth: 30 }}>
                              {stars}★
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={percentage}
                              sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                            />
                            <Typography variant="body2" sx={{ minWidth: 30 }}>
                              {percentage}%
                            </Typography>
                          </Box>
                        );
                      })}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {selectedTab === 1 && (
          <Card>
            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                Recent Customer Reviews
              </Typography>
              <List>
                {storeOwnerRatings.flatMap(owner => owner.recentReviews).map((review, index) => (
                  <React.Fragment key={review.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#1976d2' }}>
                          {review.customerName.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {review.customerName}
                            </Typography>
                            <Rating value={review.rating} readOnly size="small" />
                            <Chip label={review.serviceType} size="small" color="primary" variant="outlined" />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body1" sx={{ mb: 1 }}>
                              {review.comment}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {review.deviceType} • {review.storeOwner} • {review.date}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <ThumbUp sx={{ fontSize: 16, color: '#2e7d32' }} />
                                <Typography variant="body2" color="text.secondary">
                                  {review.helpful}
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <ThumbDown sx={{ fontSize: 16, color: '#d32f2f' }} />
                                <Typography variant="body2" color="text.secondary">
                                  {review.notHelpful}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < storeOwnerRatings.flatMap(owner => owner.recentReviews).length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        )}

        {selectedTab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                    Performance Metrics
                  </Typography>
                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        Customer Satisfaction
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={parseFloat(calculateOverallRating()) * 20}
                        sx={{ height: 12, borderRadius: 6 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {calculateOverallRating()}/5.0 average rating
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        Response Rate
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={98}
                        sx={{ height: 12, borderRadius: 6 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        98% of reviews responded to within 24 hours
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        Positive Feedback
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={92}
                        sx={{ height: 12, borderRadius: 6 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        92% of customers would recommend our service
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
                    Top Performers
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Store Owner</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Rating</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Reviews</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {storeOwnerRatings
                          .sort((a, b) => b.overallRating - a.overallRating)
                          .map((owner) => (
                            <TableRow key={owner.id}>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Avatar
                                    src={owner.avatar}
                                    sx={{ width: 40, height: 40, mr: 2, bgcolor: '#1976d2' }}
                                  >
                                    {owner.name.charAt(0)}
                                  </Avatar>
                                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                    {owner.name}
                                  </Typography>
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Rating value={owner.overallRating} readOnly size="small" />
                                <Typography variant="body2" color="text.secondary">
                                  {owner.overallRating}/5.0
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {owner.totalReviews}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Notifications */}
        <Box sx={{ mt: 4 }}>
          <Alert severity="success" icon={<Star />}>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              Excellent Performance!
            </Typography>
            <Typography variant="body2">
              Your enterprise has maintained an average rating of {calculateOverallRating()}/5.0 
              with {calculateTotalReviews()} customer reviews. Keep up the great work!
            </Typography>
          </Alert>
        </Box>
      </Container>
    </Box>
  );
};

export default EnterpriseRatings;
