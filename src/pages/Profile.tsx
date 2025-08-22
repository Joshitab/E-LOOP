import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, Stack } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [edit, setEdit] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setEdit(false);
    // Save logic here
  };

  if (!isAuthenticated) {
    return (
      <Box sx={{ maxWidth: 500, mx: 'auto', mt: 6 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h6">Please sign in to view your profile.</Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>Profile Information</Typography>
        <Stack spacing={3}>
          <TextField label="Name" name="name" value={profile.name} onChange={handleChange} disabled={!edit} fullWidth />
          <TextField label="Email" name="email" value={profile.email} onChange={handleChange} disabled={!edit} fullWidth />
        </Stack>
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
          {edit ? (
            <Button variant="contained" onClick={handleSave}>Save</Button>
          ) : (
            <Button variant="outlined" onClick={() => setEdit(true)}>Edit</Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile; 