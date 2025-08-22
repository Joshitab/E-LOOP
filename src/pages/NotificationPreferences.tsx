import React, { useState } from 'react';
import { Box, Typography, Paper, Switch, FormControlLabel, Stack } from '@mui/material';

const NotificationPreferences = () => {
  const [prefs, setPrefs] = useState({
    email: true,
    sms: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrefs({ ...prefs, [e.target.name]: e.target.checked });
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>Notification Preferences</Typography>
        <Stack spacing={2}>
          <FormControlLabel
            control={<Switch checked={prefs.email} onChange={handleChange} name="email" />}
            label="Email Notifications"
          />
          <FormControlLabel
            control={<Switch checked={prefs.sms} onChange={handleChange} name="sms" />}
            label="SMS Notifications"
          />
        </Stack>
      </Paper>
    </Box>
  );
};

export default NotificationPreferences; 