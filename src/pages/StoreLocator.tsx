import React, { useState, useEffect, Fragment } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
  Alert,
  Chip,
  Autocomplete,
  Popper,
} from '@mui/material';
import {
  LocationOn,
  Phone,
  AccessTime,
  Directions,
  Search as SearchIcon,
} from '@mui/icons-material';

interface Store {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  latitude: number;
  longitude: number;
  city: string;
  state: string;
  pincode: string;
}

const StoreLocator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [stores, setStores] = useState<Store[]>([]);
  const [allStores, setAllStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);

  // Load stores on component mount
  useEffect(() => {
    loadStores();
  }, []);

  // Generate search suggestions based on all stores
  useEffect(() => {
    if (allStores.length > 0) {
      const suggestions = new Set<string>();
      
      allStores.forEach(store => {
        suggestions.add(store.name);
        suggestions.add(store.city);
        suggestions.add(store.state);
        suggestions.add(store.pincode);
        // Add partial matches for store names
        const words = store.name.split(' ');
        words.forEach(word => {
          if (word.length > 2) {
            suggestions.add(word);
          }
        });
      });
      
      setSearchSuggestions(Array.from(suggestions));
    }
  }, [allStores]);

  const loadStores = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:4000/api/store-locations');
      if (!response.ok) {
        throw new Error('Failed to fetch stores');
      }
      const data = await response.json();
      const processedStores = data.stores.map((store: any) => ({
        ...store,
        services: JSON.parse(store.services)
      }));
      setStores(processedStores);
      setAllStores(processedStores);
    } catch (err) {
      setError('Failed to load stores. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchTerm: string) => {
    setSearchQuery(searchTerm);
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`http://localhost:4000/api/store-locations?search=${encodeURIComponent(searchTerm)}`);
      if (!response.ok) {
        throw new Error('Failed to search stores');
      }
      const data = await response.json();
      const processedStores = data.stores.map((store: any) => ({
        ...store,
        services: JSON.parse(store.services)
      }));
      setStores(processedStores);

      if (data.stores.length === 0) {
        setError('No stores found matching your search criteria');
      }
    } catch (err) {
      setError('Failed to search for stores. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStoreSelect = (store: Store) => {
    setSelectedStore(store);
  };

  const handleGetDirections = (store: Store) => {
    // In a real app, this would open Google Maps or another mapping service
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}`,
      '_blank'
    );
  };

  const filteredSuggestions = searchSuggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 8);

  return (
    <Box>
      <Box sx={{ width: '100%', mb: 4 }}>
        <img src="/images/storelocator-banner.jpg" alt="Store Locator" style={{ width: '100%', maxHeight: 250, objectFit: 'cover', borderRadius: 12 }} />
      </Box>

      <Typography variant="h3" component="h1" gutterBottom>
        Find a Store
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                Search Stores
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Search by store name, city, state, or pincode
              </Typography>
            </Box>
            
            <Autocomplete
              freeSolo
              options={filteredSuggestions}
              value={searchQuery}
              onChange={(_, newValue) => {
                if (newValue) {
                  handleSearch(newValue);
                }
              }}
              onInputChange={(_, newInputValue) => {
                setSearchQuery(newInputValue);
                if (newInputValue.length >= 2) {
                  handleSearch(newInputValue);
                } else if (newInputValue.length === 0) {
                  setStores(allStores);
                  setError('');
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  label="Search stores..."
                  placeholder="Type store name, city, or pincode"
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {loading && <CircularProgress size={20} />}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  <Box sx={{ display: 'flex', alignItems: 'center', py: 1, px: 2 }}>
                    <SearchIcon fontSize="small" sx={{ mr: 2, color: '#1976d2' }} />
                    <Typography>{option}</Typography>
                  </Box>
                </Box>
              )}
              noOptionsText="No suggestions available"
            />

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Popular searches: Hyderabad, Banjara Hills, Hitech City
              </Typography>
            </Box>
          </Paper>

          <List sx={{ mt: 2 }}>
            {stores.map((store) => (
              <Fragment key={store.id}>
                <ListItem
                  button
                  onClick={() => handleStoreSelect(store)}
                  sx={{
                    borderRadius: 2,
                    mb: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                    },
                  }}
                >
                  <ListItemIcon>
                    <LocationOn sx={{ color: '#1976d2' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={store.name}
                    secondary={`${store.city}, ${store.state}`}
                  />
                </ListItem>
                <Divider />
              </Fragment>
            ))}
          </List>
        </Grid>

        <Grid item xs={12} md={8}>
          {selectedStore ? (
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {selectedStore.name}
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        Contact Information
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Phone sx={{ mr: 1, color: '#1976d2' }} />
                        <Typography variant="body1">
                          {selectedStore.phone}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                        <LocationOn sx={{ mr: 1, mt: 0.5, color: '#1976d2' }} />
                        <Typography variant="body1">
                          {selectedStore.address}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ mr: 1, color: '#1976d2' }} />
                        <Typography variant="body1">
                          {selectedStore.hours}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        Services Offered
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {selectedStore.services.map((service, index) => (
                          <Chip
                            key={index}
                            label={service}
                            color="primary"
                            variant="outlined"
                            size="small"
                          />
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
              <CardActions>
                <Button
                  startIcon={<Directions />}
                  onClick={() => handleGetDirections(selectedStore)}
                  variant="contained"
                  color="primary"
                >
                  Get Directions
                </Button>
                <Button
                  startIcon={<Phone />}
                  variant="outlined"
                  color="primary"
                >
                  Call Store
                </Button>
              </CardActions>
            </Card>
          ) : (
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                Select a store to view details
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Use the search bar to find stores near you
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default StoreLocator; 