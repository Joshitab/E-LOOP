import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Container,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Rating,
  IconButton,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
} from '@mui/material';
import {
  Search,
  Favorite,
  Phone,
  Email,
  Person,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// Contact information for sellers
const contactInfo = [
  {
    id: 1,
    name: 'Joshita Bhaviripudi',
    phone: '6303896121',
    email: 'joshitabhaviripudi@gmail.com',
    role: 'Sales Manager'
  },
  {
    id: 2,
    name: 'Karthikeya Nandireddy',
    phone: '7287851999',
    email: 'karthikeyanandireddy1@gmail.com',
    role: 'Customer Support'
  },
  {
    id: 3,
    name: 'Lokesh Kumar',
    phone: '8897999674',
    email: 'lokeshkumar@gmail.com',
    role: 'Technical Support'
  }
];

// Sample product data
const products = [
  // New Products
  {
    id: 1,
    name: 'iPhone 15 Pro',
    category: 'smartphone',
    price: 79999,
    originalPrice: 119999,
    image: '/images/smartphone.jpg',
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isUsed: false,
    condition: null,
    seller: 'E-LOOP Store',
  },
  {
    id: 2,
    name: 'MacBook Air M2',
    category: 'laptop',
    price: 109999,
    originalPrice: 129999,
    image: '/images/laptop.jpg',
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isUsed: false,
    condition: null,
    seller: 'E-LOOP Store',
  },
  {
    id: 3,
    name: 'iPad Air 5th Gen',
    category: 'tablet',
    price: 49999,
    originalPrice: 59999,
    image: '/images/tablet.jpg',
    rating: 4.7,
    reviews: 156,
    isNew: true,
    isUsed: false,
    condition: null,
    seller: 'E-LOOP Store',
  },
  // Used Products (User-generated)
  {
    id: 4,
    name: 'iPhone 13 Pro',
    category: 'smartphone',
    price: 42999,
    originalPrice: 99999,
    image: '/images/smartphone.jpg',
    rating: 4.5,
    reviews: 23,
    isNew: false,
    isUsed: true,
    condition: 'Excellent',
    seller: 'John D.',
    location: 'New Delhi, DL',
  },
  {
    id: 5,
    name: 'Dell XPS 13',
    category: 'laptop',
    price: 59999,
    originalPrice: 129999,
    image: '/images/laptop.jpg',
    rating: 4.3,
    reviews: 15,
    isNew: false,
    isUsed: true,
    condition: 'Good',
    seller: 'Sarah M.',
    location: 'Mumbai, MH',
  },
  {
    id: 6,
    name: 'Samsung Galaxy Tab S8',
    category: 'tablet',
    price: 24999,
    originalPrice: 69999,
    image: '/images/tablet.jpg',
    rating: 4.6,
    reviews: 8,
    isNew: false,
    isUsed: true,
    condition: 'Fair',
    seller: 'Mike R.',
    location: 'Bangalore, KA',
  },
  {
    id: 7,
    name: 'AirPods Pro 2nd Gen',
    category: 'accessories',
    price: 14999,
    originalPrice: 20999,
    image: '/images/desktop.jpg',
    rating: 4.8,
    reviews: 67,
    isNew: true,
    isUsed: false,
    condition: null,
    seller: 'E-LOOP Store',
  },
  {
    id: 8,
    name: 'iPhone 14 Battery',
    category: 'spare-parts',
    price: 2499,
    originalPrice: 3999,
    image: '/images/repair.jpg',
    rating: 4.4,
    reviews: 34,
    isNew: true,
    isUsed: false,
    condition: null,
    seller: 'E-LOOP Store',
  },
];

const Shop = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const { addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<typeof contactInfo[0] | null>(null);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleContactSeller = () => {
    setContactModalOpen(true);
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleEmail = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesCondition = !selectedCondition || 
      (selectedCondition === 'new' && product.isNew) ||
      (selectedCondition === 'used' && product.isUsed);
    
    return matchesSearch && matchesCategory && matchesCondition;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1e293b', textShadow: '0 1px 8px rgba(255,255,255,0.08)' }}>
              Shop Electronics
            </Typography>
            <Typography variant="h6" sx={{ opacity: 1, maxWidth: 600, mx: 'auto', mb: 4, color: '#334155' }}>
              Discover new and used electronics at great prices. Quality guaranteed on all products.
            </Typography>
            <Button
              component={RouterLink}
              to="/sell-device"
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'secondary.main',
                color: 'white',
                px: 4,
                py: 1.5,
                '&:hover': {
                  bgcolor: 'secondary.dark',
                },
              }}
            >
              Sell Your Device
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Filters and Search */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: '#64748b' }} />,
                  style: { color: '#1e293b', background: 'transparent', fontWeight: 500 },
                  placeholder: 'Search products...',
                }}
                InputLabelProps={{ style: { color: '#1e293b', fontWeight: 600 } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#1e293b',
                    background: 'transparent',
                    fontWeight: 500,
                    '& fieldset': {
                      borderColor: '#cbd5e1',
                    },
                    '&:hover fieldset': {
                      borderColor: '#2563eb',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2563eb',
                    },
                    '& input::placeholder': {
                      color: '#1e293b',
                      opacity: 1,
                    },
                  },
                  input: { color: '#1e293b' },
                  fontWeight: 500,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: '#1e293b', fontWeight: 600 }}>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  label="Category"
                  sx={{
                    color: '#1e293b',
                    background: 'transparent',
                    fontWeight: 500,
                    '.MuiSelect-select': { color: '#1e293b', fontWeight: 500, background: 'transparent' },
                  }}
                >
                  <MenuItem value="">All Categories</MenuItem>
                  <MenuItem value="smartphone">Smartphones</MenuItem>
                  <MenuItem value="laptop">Laptops</MenuItem>
                  <MenuItem value="tablet">Tablets</MenuItem>
                  <MenuItem value="accessories">Accessories</MenuItem>
                  <MenuItem value="spare-parts">Spare Parts</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: '#1e293b', fontWeight: 600 }}>Condition</InputLabel>
                <Select
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  label="Condition"
                  sx={{
                    color: '#1e293b',
                    background: 'transparent',
                    fontWeight: 500,
                    '.MuiSelect-select': { color: '#1e293b', fontWeight: 500, background: 'transparent' },
                  }}
                >
                  <MenuItem value="">All Conditions</MenuItem>
                  <MenuItem value="new">New</MenuItem>
                  <MenuItem value="used">Used</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: '#1e293b', fontWeight: 600 }}>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  label="Sort By"
                  sx={{
                    color: '#1e293b',
                    background: 'transparent',
                    fontWeight: 500,
                    '.MuiSelect-select': { color: '#1e293b', fontWeight: 500, background: 'transparent' },
                  }}
                >
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Highest Rated</MenuItem>
                  <MenuItem value="newest">Newest First</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Used Products Section */}
        {filteredProducts.some(p => p.isUsed) && (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3, color: '#1e293b' }}>
              Used Devices from Our Community
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#1e293b', fontWeight: 600, fontSize: { xs: '1.1rem', sm: '1.2rem' }, background: 'rgba(255,255,255,0.85)', px: 2, py: 1, borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'inline-block', textShadow: '0 1px 4px rgba(255,255,255,0.5)' }}>
              Quality pre-owned devices from verified sellers. All used devices are inspected and come with our quality guarantee.
            </Typography>
            <Grid container spacing={3}>
              {filteredProducts
                .filter(product => product.isUsed)
                .slice(0, 6)
                .map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4,
                      },
                      transition: 'all 0.3s ease-in-out',
                    }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: '100%',
                          height: 200,
                          objectFit: 'cover',
                        }}
                      />
                      <Chip
                        label="Used"
                        color="secondary"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                        }}
                      />
                      <Chip
                        label={product.condition}
                        color="primary"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                        }}
                      />
                      <IconButton
                        onClick={() => toggleFavorite(product.id)}
                        sx={{
                          position: 'absolute',
                          bottom: 8,
                          right: 8,
                          bgcolor: 'rgba(255, 255, 255, 0.9)',
                          '&:hover': {
                            bgcolor: 'rgba(255, 255, 255, 1)',
                          },
                        }}
                      >
                        <Favorite
                          sx={{
                            color: favorites.includes(product.id) ? 'error.main' : 'text.secondary',
                          }}
                        />
                      </IconButton>
                    </Box>
                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#1e293b' }}>
                        {product.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Rating value={product.rating} precision={0.1} size="small" readOnly />
                        <Typography variant="body2" sx={{ ml: 1, color: '#475569' }}>
                          ({product.reviews})
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          ₹{product.price.toLocaleString('en-IN')}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ textDecoration: 'line-through', ml: 1, color: '#64748b' }}
                        >
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ color: '#334155' }}>
                          Seller: {product.seller}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#334155' }}>
                          Location: {product.location}
                        </Typography>
                      </Box>
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{ mt: 'auto' }}
                        onClick={handleContactSeller}
                      >
                        Contact Seller
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* New Products Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3, color: '#1e293b' }}>
            New Products
          </Typography>
          <Grid container spacing={3}>
            {currentProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4,
                    },
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: 200,
                        objectFit: 'cover',
                      }}
                    />
                    {product.isNew && (
                      <Chip
                        label="New"
                        color="primary"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                        }}
                      />
                    )}
                    <IconButton
                      onClick={() => toggleFavorite(product.id)}
                      sx={{
                        position: 'absolute',
                        bottom: 8,
                        right: 8,
                        bgcolor: 'rgba(255, 255, 255, 0.9)',
                        '&:hover': {
                          bgcolor: 'rgba(255, 255, 255, 1)',
                        },
                      }}
                    >
                      <Favorite
                        sx={{
                          color: favorites.includes(product.id) ? 'error.main' : 'text.secondary',
                        }}
                      />
                    </IconButton>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#1e293b' }}>
                      {product.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={product.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" sx={{ ml: 1, color: '#475569' }}>
                        ({product.reviews})
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </Typography>
                      {product.originalPrice > product.price && (
                        <Typography
                          variant="body2"
                          sx={{ textDecoration: 'line-through', ml: 1, color: '#64748b' }}
                        >
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </Typography>
                      )}
                    </Box>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{ mt: 'auto' }}
                      onClick={() => {
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          image: product.image,
                          quantity: 1,
                        });
                        setSnackbarOpen(true);
                        // Navigate to cart after a short delay
                        setTimeout(() => {
                          navigate('/cart');
                        }, 1500);
                      }}
                    >
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={Math.ceil(filteredProducts.length / productsPerPage)}
            page={currentPage}
            onChange={(_, page) => setCurrentPage(page)}
            color="primary"
            size="large"
          />
        </Box>
      </Container>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message="Added to cart successfully! Redirecting to cart..."
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />

      {/* Contact Seller Modal */}
      <Dialog
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person />
            <Typography variant="h6">Contact Our Team</Typography>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="body1" sx={{ mb: 3, color: '#475569' }}>
            Choose how you'd like to contact us. We're here to help with any questions about our products.
          </Typography>
          
          <Grid container spacing={2}>
            {contactInfo.map((contact) => (
              <Grid item xs={12} key={contact.id}>
                <Paper sx={{ p: 3, border: '1px solid #e2e8f0' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b' }}>
                        {contact.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {contact.role}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                      variant="outlined"
                      startIcon={<Phone />}
                      onClick={() => handleCall(contact.phone)}
                      sx={{ 
                        borderColor: '#10b981', 
                        color: '#10b981',
                        '&:hover': { borderColor: '#059669', bgcolor: 'rgba(16, 185, 129, 0.04)' }
                      }}
                    >
                      Call {contact.phone}
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<Email />}
                      onClick={() => handleEmail(contact.email)}
                      sx={{ 
                        borderColor: '#2563eb', 
                        color: '#2563eb',
                        '&:hover': { borderColor: '#1d4ed8', bgcolor: 'rgba(37, 99, 235, 0.04)' }
                      }}
                    >
                      Send Email
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={() => setContactModalOpen(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Shop; 