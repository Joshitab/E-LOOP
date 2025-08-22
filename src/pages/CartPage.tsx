import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Button, 
  Stack, 
  Divider, 
  Checkbox,
  IconButton,
  Paper,
  Grid
} from '@mui/material';
import { Add, Remove, Delete } from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { 
    cart, 
    removeFromCart, 
    clearCart, 
    updateQuantity,
    toggleItemSelection,
    selectAllItems,
    deselectAllItems,
    getSelectedItems,
    getSelectedTotal
  } = useCart();

  const selectedItems = getSelectedItems();
  const selectedTotal = getSelectedTotal();
  const allSelected = cart.length > 0 && cart.every(item => item.selected);

  const handleBuyNow = () => {
    if (selectedItems.length === 0) return;
    
    // Store selected items in localStorage for Buy Now page
    localStorage.setItem('buyNowItems', JSON.stringify(selectedItems));
    localStorage.setItem('buyNowTotal', selectedTotal.toString());
    
    navigate('/buy-now');
  };

  const handleSelectAll = () => {
    if (allSelected) {
      deselectAllItems();
    } else {
      selectAllItems();
    }
  };

  if (cart.length === 0) {
    return (
      <Box sx={{ maxWidth: 700, mx: 'auto', py: 6, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>
          Your Cart
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your cart is empty.
        </Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/shop')}
          sx={{ px: 4, py: 1.5 }}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', py: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>
        Your Cart ({cart.length} items)
      </Typography>

      {/* Selection Controls */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Checkbox
            checked={allSelected}
            onChange={handleSelectAll}
            color="primary"
          />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {allSelected ? 'Deselect All' : 'Select All'}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {selectedItems.length} of {cart.length} items selected
        </Typography>
      </Paper>

      {/* Cart Items */}
      <Stack spacing={2} sx={{ mb: 4 }}>
        {cart.map(item => (
          <Paper key={item.id} sx={{ p: 3, border: '1px solid #e2e8f0' }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} sm={1}>
                <Checkbox
                  checked={item.selected || false}
                  onChange={() => toggleItemSelection(item.id)}
                  color="primary"
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{ 
                    width: '100%', 
                    height: 80, 
                    objectFit: 'cover', 
                    borderRadius: 8 
                  }} 
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  {item.name}
                </Typography>
                <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </Typography>
                {item.originalPrice && item.originalPrice > item.price && (
                  <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                    ₹{item.originalPrice.toLocaleString('en-IN')}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Remove />
                  </IconButton>
                  <Typography variant="body1" sx={{ minWidth: 40, textAlign: 'center' }}>
                    {item.quantity}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Add />
                  </IconButton>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Total: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <IconButton
                  color="error"
                  onClick={() => removeFromCart(item.id)}
                  sx={{ mb: 1 }}
                >
                  <Delete />
                </IconButton>
                <Typography variant="body2" color="text.secondary">
                  Remove
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Stack>

      {/* Summary and Actions */}
      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              Cart Summary
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedItems.length} items selected
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', mt: 2 }}>
              Total: ₹{selectedTotal.toLocaleString('en-IN')}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
              <Button
                variant="outlined"
                color="error"
                onClick={clearCart}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Clear Cart
              </Button>
              <Button
                variant="contained"
                onClick={handleBuyNow}
                disabled={selectedItems.length === 0}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Buy Now ({selectedItems.length} items)
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default CartPage; 