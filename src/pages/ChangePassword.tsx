import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Stack, Alert } from '@mui/material';

const ChangePassword = () => {
  const [form, setForm] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (form.new !== form.confirm) {
      setError('New passwords do not match');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('Password changed successfully!');
    // Save logic here
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>Change Password</Typography>
        <Stack spacing={3}>
          <TextField label="Current Password" name="current" type="password" value={form.current} onChange={handleChange} fullWidth />
          <TextField label="New Password" name="new" type="password" value={form.new} onChange={handleChange} fullWidth />
          <TextField label="Confirm New Password" name="confirm" type="password" value={form.confirm} onChange={handleChange} fullWidth />
        </Stack>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ChangePassword; 