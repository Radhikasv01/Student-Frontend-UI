

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, TextField, Button, Typography, FormControl, InputLabel, Select, MenuItem,
  FormHelperText, Grid, Paper, Snackbar, Alert, Checkbox, FormControlLabel
} from '@mui/material';
import axiosInstance from './axios';

const Register = () => {
  const [formData, setFormData] = useState({
    UserName: '',
    EmailAddress: '',
    Password: '',
    Mobile: '',
    Date: '',
    Address: '',
    Pincode: '',
    RoleId: '',
    IsActive: true, // Default to true (active)
  });

  const [errors, setErrors] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [customMessage, setCustomMessage] = useState(''); // New state for the specific message
  const navigate = useNavigate(); // Initialize useNavigate

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    const { UserName, EmailAddress, Password, Mobile, Date, Address, Pincode, RoleId } = formData;
    let validationErrors = {};
    
    // Validate User Name
    if (!UserName) validationErrors.UserName = 'User Name is required';
    
    // Validate Email Address
    if (!EmailAddress || !/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(EmailAddress)) {
      validationErrors.EmailAddress = 'Valid email is required';
    }
    
    // Validate Password: at least one uppercase letter and one number
    if (!Password) {
      validationErrors.Password = 'Password is required';
    } else if (!/(?=.*[A-Z])(?=.*\d)/.test(Password)) {
      validationErrors.Password = 'Password must contain at least one uppercase letter and one number';
    }

    // Validate Mobile Number: only 10 digits
    if (!Mobile) {
      validationErrors.Mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(Mobile)) {
      validationErrors.Mobile = 'Mobile number must be exactly 10 digits';
    }
    
    // Validate other fields
    if (!Date) validationErrors.Date = 'Date is required';
    if (!Address) validationErrors.Address = 'Address is required';
    if (!Pincode) validationErrors.Pincode = 'Pincode is required';
    if (RoleId === '') validationErrors.RoleId = 'Role is required'; // Changed to '' for default value
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors({});

    try {
      // Make API request
      const response = await axiosInstance.post('Register/Add', { ...formData });

      // Handle response
      if (response.data) {
        setSnackbarMessage(response.data.response.message || 'Registration successful');
        setSnackbarSeverity('success');
        setCustomMessage('Your registration was successful!'); // Set custom message

        // Redirect to /home after 1 second
        setTimeout(() => {
          navigate('/home/view');
        }, 1000);
      } else {
        setSnackbarMessage('Registration failed: ' + (response.data.response.message || 'Unknown error'));
        setSnackbarSeverity('error');
        setCustomMessage('There was an issue with your registration.'); // Set custom message
      }
    } catch (error) {
      if (error.response && error.response.status === 409) {
        // Handle username already exists error
        setSnackbarMessage('Username already exists. Please choose a different username.');
        setSnackbarSeverity('error');
        setCustomMessage('Username already exists.'); // Set custom message
      } else {
        setSnackbarMessage('An error occurred during registration.');
        setSnackbarSeverity('error');
        setCustomMessage('An error occurred.'); // Set custom message
      }
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Handle cancel button click
  const handleCancel = () => {
    // Reset form data
    setFormData({
      UserName: '',
      EmailAddress: '',
      Password: '',
      Mobile: '',
      Date: '',
      Address: '',
      Pincode: '',
      RoleId: '',
     
    });
    
    // Clear errors
    setErrors({});
    
    // Close the Snackbar if open
    if (snackbarOpen) {
      setSnackbarOpen(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
        <Typography variant="h5" align="center" gutterBottom>Register</Typography>
        {customMessage && (
          <Typography variant="body2" color="textSecondary" align="center" paragraph>
            {customMessage}
          </Typography>
        )}
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="User Name"
                name="UserName"
                value={formData.UserName}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.UserName}
                helperText={errors.UserName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email Address"
                name="EmailAddress"
                value={formData.EmailAddress}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.EmailAddress}
                helperText={errors.EmailAddress}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Password"
                name="Password"
                type="password"
                value={formData.Password}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.Password}
                helperText={errors.Password}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Mobile"
                name="Mobile"
                value={formData.Mobile}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.Mobile}
                helperText={errors.Mobile}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Date"
                name="Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={formData.Date}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.Date}
                helperText={errors.Date}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Address"
                name="Address"
                value={formData.Address}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.Address}
                helperText={errors.Address}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Pincode"
                name="Pincode"
                type="number"
                value={formData.Pincode}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.Pincode}
                helperText={errors.Pincode}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth margin="normal" error={!!errors.RoleId}>
                <InputLabel>Role</InputLabel>
                <Select
                  name="RoleId"
                  value={formData.RoleId}
                  onChange={handleChange}
                >
                  <MenuItem value={1}>Admin</MenuItem>
                  <MenuItem value={2}>User</MenuItem>
                </Select>
                <FormHelperText>{errors.RoleId}</FormHelperText>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="IsActive"
                    checked={formData.IsActive}
                    onChange={handleChange}
                  />
                }
                label="Active"
              />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary" fullWidth>Register</Button>
            </Grid>
            <Grid item xs={12}>
              <Button variant="outlined" color="secondary" fullWidth onClick={handleCancel}>Cancel</Button>
            </Grid>
          </Grid>
        </form>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbarSeverity}
            sx={{ width: '100%' }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Paper>
    </Container>
  );
};

export default Register;
