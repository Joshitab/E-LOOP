import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Container,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Rating,
  IconButton,
  Breadcrumbs,
  Snackbar,
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Home,
  NavigateNext,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

// Sample accessories data
const accessories = [
  {
    id: 1,
    name: 'Wireless Charging Pad',
    category: 'charging',
    price: 1499,
    originalPrice: 1999,
    rating: 4.4,
    reviews: 92,
    image: '/images/smartphone.jpg',
    badge: 'Fast Charge',
    inStock: true,
    discount: 26,
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices',
  },
  {
    id: 2,
    name: 'Bluetooth Headphones',
    category: 'audio',
    price: 2499,
    originalPrice: 3499,
    rating: 4.3,
    reviews: 145,
    image: '/images/smartphone.jpg',
    badge: 'Noise Cancel',
    inStock: true,
    discount: 25,
    description: 'Premium wireless headphones with active noise cancellation',
  },
  {
    id: 3,
    name: 'iPhone Protective Case',
    category: 'cases',
    price: 799,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 203,
    image: '/images/smartphone.jpg',
    badge: 'Shock Proof',
    inStock: true,
    discount: 24,
    description: 'Military-grade protection with precise cutouts and wireless charging support',
  },
  {
    id: 4,
    name: 'USB-C to Lightning Cable',
    category: 'cables',
    price: 499,
    originalPrice: 899,
    rating: 4.5,
    reviews: 178,
    image: '/images/smartphone.jpg',
    badge: 'MFi Certified',
    inStock: true,
    discount: 33,
    description: 'Apple MFi certified cable for fast charging and data transfer',
  },
  {
    id: 5,
    name: 'Laptop Stand',
    category: 'cases',
    price: 1299,
    originalPrice: 1999,
    rating: 4.2,
    reviews: 89,
    image: '/images/laptop.jpg',
    badge: 'Ergonomic',
    inStock: true,
    discount: 22,
    description: 'Adjustable aluminum laptop stand for better posture and cooling',
  },
  {
    id: 6,
    name: 'Power Bank 10000mAh',
    category: 'charging',
    price: 1799,
    originalPrice: 2499,
    rating: 4.7,
    reviews: 156,
    image: '/images/smartphone.jpg',
    badge: 'High Capacity',
    inStock: true,
    discount: 29,
    description: 'Compact power bank with fast charging and multiple ports',
  },
  {
    id: 7,
    name: 'Wireless Mouse',
    category: 'audio',
    price: 899,
    originalPrice: 1299,
    rating: 4.1,
    reviews: 67,
    image: '/images/laptop.jpg',
    badge: 'Silent Click',
    inStock: true,
    discount: 27,
    description: 'Ergonomic wireless mouse with silent clicking technology',
  },
  {
    id: 8,
    name: 'Screen Protector Pack',
    category: 'cases',
    price: 299,
    originalPrice: 499,
    rating: 4.4,
    reviews: 234,
    image: '/images/smartphone.jpg',
    badge: '3-Pack',
    inStock: false,
    discount: 33,
    description: 'Tempered glass screen protectors with easy installation kit',
  },
];

const subcategories = [
  { value: 'all', label: 'All Accessories' },
  { value: 'charging', label: 'Charging' },
  { value: 'audio', label: 'Audio' },
  { value: 'cases', label: 'Cases & Protection' },
  { value: 'cables', label: 'Cables & Adapters' },
];

const Accessories = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const { addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleFavoriteToggle = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = accessories.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubcategory = selectedSubcategory === 'all' || product.category === selectedSubcategory;
    
    return matchesSearch && matchesSubcategory;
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
      <Box sx={{ bgcolor: 'secondary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Accessories
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto', mb: 4 }}>
              Premium accessories to enhance your device experience. From charging solutions to audio equipment.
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
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNext fontSize="small" />} 
          sx={{ mb: 3 }}
        >
          <Button
            component={RouterLink}
            to="/"
            startIcon={<Home />}
            sx={{ color: 'text.secondary' }}
          >
            Home
          </Button>
          <Button
            component={RouterLink}
            to="/shop"
            sx={{ color: 'text.secondary' }}
          >
            Shop
          </Button>
          <Typography color="text.primary">Accessories</Typography>
        </Breadcrumbs>

        {/* Filters and Search */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search accessories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedSubcategory}
                  onChange={(e) => setSelectedSubcategory(e.target.value)}
                  label="Category"
                >
                  {subcategories.map((subcategory) => (
                    <MenuItem key={subcategory.value} value={subcategory.value}>
                      {subcategory.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  label="Sort By"
                >
                  <MenuItem value="featured">Featured</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Highest Rated</MenuItem>
                  <MenuItem value="newest">Newest</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Category Overview */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
            Accessory Categories
          </Typography>
          <Grid container spacing={2}>
            {subcategories.slice(1).map((category) => (
              <Grid item key={category.value}>
                <Chip
                  label={category.label}
                  variant={selectedSubcategory === category.value ? 'filled' : 'outlined'}
                  color={selectedSubcategory === category.value ? 'primary' : 'default'}
                  onClick={() => setSelectedSubcategory(category.value)}
                  sx={{ cursor: 'pointer' }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Products Grid */}
        <Grid container spacing={3}>
          {currentProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.image}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  {product.badge && (
                    <Chip
                      label={product.badge}
                      color="secondary"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        fontSize: '0.75rem',
                      }}
                    />
                  )}
                  <IconButton
                    onClick={() => handleFavoriteToggle(product.id)}
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 1)',
                      },
                    }}
                  >
                    {favorites.includes(product.id) ? (
                      <Favorite sx={{ color: '#e53e3e' }} />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                  {!product.inStock && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        bgcolor: 'rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h6" color="white" sx={{ fontWeight: 600 }}>
                        Out of Stock
                      </Typography>
                    </Box>
                  )}
                </Box>

                <CardContent sx={{ flexGrow: 1, p: 2 }}>
                  <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600, fontSize: '1rem' }}>
                    {product.name}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, minHeight: 40 }}>
                    {product.description}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Rating value={product.rating} precision={0.1} size="small" readOnly />
                    <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                      ({product.reviews})
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </Typography>
                    {product.originalPrice > product.price && (
                      <Typography
                        variant="body2"
                        sx={{
                          textDecoration: 'line-through',
                          color: 'text.secondary',
                        }}
                      >
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </Typography>
                    )}
                    {product.discount && (
                      <Chip
                        label={`-${product.discount}%`}
                        size="small"
                        color="error"
                        sx={{ fontSize: '0.75rem' }}
                      />
                    )}
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    disabled={!product.inStock}
                    startIcon={<ShoppingCart />}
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
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, page) => setCurrentPage(page)}
              color="secondary"
              size="large"
            />
          </Box>
        )}

        {/* No Results */}
        {currentProducts.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" gutterBottom>
              No accessories found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search criteria or browse other categories
            </Typography>
          </Box>
        )}
      </Container>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message="Added to cart successfully! Redirecting to cart..."
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
};

export default Accessories; 