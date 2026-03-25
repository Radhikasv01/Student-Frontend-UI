
import React, { useState } from 'react';
import { Button, TextField, Container, Typography, Box, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from './axios';

const Login = () => {
    const [form, setForm] = useState({
        username: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('info');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prevForm => ({
            ...prevForm,
            [name]: value
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        
        // Basic validation
        const { username, password } = form;
        let validationErrors = {};

        if (!username) validationErrors.username = 'Username is required if provided';
        if (!password) validationErrors.password = 'Password is required if provided';

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        try {
            const response = await axiosInstance.post('Login/Login', {
                token: '',
                username: username || '', // Allow empty username
                password: password || ''  // Allow empty password
            });

            if (response.data && response.data.login && response.data.login.token) {
                const acctoken = response.data.login.token;
                axios.defaults.headers.common['Authorization'] = acctoken;
                const RoleId = response.data.login.role_Id;
                const Id = response.data.login.id;
                const username = response.data.login.userName;
                localStorage.setItem("USERNAME", response.data.login.userName);
                localStorage.setItem("RoleId", response.data.login.role_Id);
                localStorage.setItem("Id", response.data.login.id);
                
                setSnackbarMessage('Login Successful');
                setSnackbarSeverity('success');
                setSnackbarOpen(true);

                // Navigate to the desired page after a successful login
                setTimeout(() => {
                    navigate('/home');
                }, 1000);
            } else {
                throw new Error('Invalid login');
            }
        } catch (err) {
            setSnackbarMessage('Invalid username or password');
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
        }
    };

    const handleCancel = () => {
        // Clear the form fields
        setForm({
            username: '',
            password: ''
        });
        // Optionally, navigate to another page or perform another action
        navigate('/'); // Navigate to the home page or another page
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <Container maxWidth="xs" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Login
            </Typography>
            <Box 
                component="form" 
                noValidate 
                autoComplete="off" 
                onSubmit={handleLogin} 
                sx={{ width: '100%' }}
            >
                <TextField
                    margin="normal"
                    fullWidth
                    label="Username"
                    autoComplete="username"
                    autoFocus
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                    error={!!errors.username}
                    helperText={errors.username}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                    error={!!errors.password}
                    helperText={errors.password}
                />
                <Box display="flex" justifyContent="space-between" width="100%" mt={2}>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mr: 1 }}
                    >
                        Login
                    </Button>
                    <Button
                        variant="outlined"
                        color="secondary"
                        fullWidth
                        onClick={handleCancel}
                        sx={{ ml: 1 }}
                    >
                        Cancel
                    </Button>
                </Box>
            </Box>
            
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default Login;
