

import React, { useEffect, useState } from 'react';
import axiosInstance from './axios';
import { useMyContext } from '../Components/AuthContext';
import {
    Container,
    Typography,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormControlLabel,
    Checkbox,
    Snackbar,
    Alert,
    IconButton,
    InputAdornment
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const UserView = () => {
    const { state } = useMyContext();
    const [user, setUser] = useState(null);
    const [editUser, setEditUser] = useState({
        userName: '',
        emailAddress: '',
        password: '',
        mobile: '',
        address: '',
        pincode: '',
        date: '',
        roleId: '', // Default role
        isActive: true // Add isActive field
    });
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [userIdToDelete, setUserIdToDelete] = useState(null);
    const [errors, setErrors] = useState({});
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [showPassword, setShowPassword] = useState(false);

    const Id = +localStorage.getItem("Id");
    const Role = +localStorage.getItem("RoleId");

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const response = await axiosInstance.get(`Register/GetById?Id=${Id}`);
            setUser(response.data.register);
            setEditUser(response.data.register); // Update editUser with fetched data
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    };

    const handleEditClick = () => {
        if (user) {
            setEditUser(user);
            setOpenEditDialog(true);
        }
    };

    const handleEditClose = () => {
        setOpenEditDialog(false);
        setErrors({});
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = { ...errors };

        // Username validation
        if (!editUser?.userName) {
            newErrors.userName = 'Username is required';
            valid = false;
        } else {
            newErrors.userName = '';
        }

        // Password validation: must start with a capital letter and include at least one number
        if (!editUser?.password) {
            newErrors.password = 'Password is required';
            valid = false;
        } else if (!/^[A-Z]/.test(editUser.password)) {
            newErrors.Password = 'Password must start with a capital letter';
            valid = false;
        } else if (!/\d/.test(editUser.password)) {
            newErrors.Password = 'Password must contain at least one number';
            valid = false;
        } else {
            newErrors.Password = '';
        }

        // Email validation: must be a valid email address
        if (!editUser?.emailAddress) {
            newErrors.emailAddress = 'Email is required';
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editUser.emailAddress)) {
            newErrors.emailAddress = 'Email is invalid';
            valid = false;
        } else {
            newErrors.emailAddress = '';
        }

        // Mobile number validation: must be 10 digits
        if (!editUser?.mobile) {
            newErrors.mobile = 'Mobile number is required';
            valid = false;
        } else if (!/^\d{10}$/.test(editUser.mobile)) {
            newErrors.mobile = 'Mobile number must be 10 digits';
            valid = false;
        } else {
            newErrors.mobile = '';
        }

        // Address validation
        if (!editUser?.address) {
            newErrors.address = 'Address is required';
            valid = false;
        } else {
            newErrors.address = '';
        }

        // Pincode validation: must be a number (typically 6 digits)
        if (!editUser?.pincode) {
            newErrors.pincode = 'Pincode is required';
            valid = false;
        } else {
            newErrors.pincode = '';
        }

        // Role validation (only for Admins)
        if (Role === 1 && editUser?.roleId === undefined) {
            newErrors.roleId = 'Role is required';
            valid = false;
        } else {
            newErrors.roleId = '';
        }

        // IsActive validation (only for Admins)
        if (Role === 1 && editUser?.isActive === undefined) {
            newErrors.isActive = 'Status is required';
            valid = false;
        } else {
            newErrors.isActive = '';
        }

        setErrors(newErrors);
        return valid;
    };

    const handleUpdateUser = async () => {
        if (!validateForm()) return;

        try {
            const response = await axiosInstance.put('Register/Update', editUser);
            setSnackbarMessage('User updated successfully!');
            setSnackbarSeverity('success');
            fetchUser(); // Refetch the user data after update
        } catch (error) {
            console.error("Error updating user:", error);
            setSnackbarMessage('Error updating user');
            setSnackbarSeverity('error');
        } finally {
            handleEditClose();
            setSnackbarOpen(true);
        }
    };

    const handleDeleteConfirmation = () => {
        // Prevent self-deletion
        if (user && user.id === Id) {
            setSnackbarMessage('You cannot delete your own account.');
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
            return;
        }
        setUserIdToDelete(user.id);
        setOpenDeleteDialog(true);
    };

    const handleDelete = async () => {
        if (userIdToDelete === null) return;

        try {
            await axiosInstance.delete(`Register/Delete?id=${userIdToDelete}`);
            setSnackbarMessage('User deleted successfully!');
            setSnackbarSeverity('success');
            setUser(null); // Clear user data after deletion
        } catch (error) {
            console.error("Error deleting user:", error);
            setSnackbarMessage('Error deleting user');
            setSnackbarSeverity('error');
        } finally {
            setOpenDeleteDialog(false);
            setUserIdToDelete(null);
            setSnackbarOpen(true);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <Container>
            <Typography variant="h4" align="center" sx={{ mt: 4 }}>User Details</Typography>
            {user ? (
                <>
                    <Typography variant="h6">Username: {user.userName}</Typography>
                    <Typography variant="h6">Email: {user.emailAddress}</Typography>
                    <Typography variant="h6">Role: {user.roleId === 1 ? 'Admin' : user.roleId === 2 ? 'User' : 'Unknown Role'}</Typography>
                    <Typography variant="h6">Mobile: {user.mobile}</Typography>
                    <Typography variant="h6">Address: {user.address}</Typography>
                    <Typography variant="h6">Pincode: {user.pincode}</Typography>
                    <Typography variant="h6">Date: {new Date(user.date).toLocaleDateString()}</Typography>
                    <Typography variant="h6">Active: {user.isActive ? 'Yes' : 'No'}</Typography>

                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleEditClick}
                        sx={{ mt: 2, mr: 1 }}
                    >
                        Edit
                    </Button>
                    {/* Show delete button only if not self */}
                    {Role==1&&(
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleDeleteConfirmation}
                        >
                            Delete
                        </Button>
                    )}
                </>
            ) : (
                <Typography>No user found.</Typography>
            )}

            {/* Edit User Dialog */}
            <Dialog open={openEditDialog} onClose={handleEditClose}>
                <DialogTitle>Edit User</DialogTitle>
                <DialogContent>
                    {editUser && (
                        <>
                            <TextField
                                autoFocus
                                margin="dense"
                                label="Username"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editUser.userName}
                                onChange={(e) => setEditUser({ ...editUser, userName: e.target.value })}
                                error={!!errors.userName}
                                helperText={errors.userName}
                            />
                            <TextField 
                                margin="dense" 
                                label="Password" 
                                type={showPassword ? 'text' : 'password'}
                                fullWidth 
                                variant="outlined"
                                value={editUser.password} 
                                onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                                error={!!errors.Password}
                                helperText={errors.Password}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                margin="dense"
                                label="Email"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editUser.emailAddress}
                                onChange={(e) => setEditUser({ ...editUser, emailAddress: e.target.value })}
                                error={!!errors.emailAddress}
                                helperText={errors.emailAddress}
                            />
                            <TextField
                                margin="dense"
                                label="Mobile"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editUser.mobile}
                                onChange={(e) => setEditUser({ ...editUser, mobile: e.target.value })}
                                error={!!errors.mobile}
                                helperText={errors.mobile}
                            />
                            <TextField
                                margin="dense"
                                label="Address"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editUser.address}
                                onChange={(e) => setEditUser({ ...editUser, address: e.target.value })}
                                error={!!errors.address}
                                helperText={errors.address}
                            />
                            <TextField
                                margin="dense"
                                label="Pincode"
                                type="number"
                                fullWidth
                                variant="outlined"
                                value={editUser.pincode}
                                onChange={(e) => setEditUser({ ...editUser, pincode: e.target.value })}
                                error={!!errors.pincode}
                                helperText={errors.pincode}
                            />
                           
                            
                                <FormControl fullWidth margin="normal">
                                    <InputLabel>Role</InputLabel>
                                    <Select
                                        value={editUser.roleId || ''}
                                        onChange={(e) => setEditUser({ ...editUser, roleId: e.target.value })}
                                        label="Role"
                                        error={!!errors.roleId}
                                    >
                                        {Role === 1 &&( <MenuItem value={1}>Admin</MenuItem>)}
                                        <MenuItem value={2}>User</MenuItem>
                                    </Select>
                                </FormControl>
                                <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={editUser.isActive || false}
                                        onChange={(e) => setEditUser({ ...editUser, isActive: e.target.checked })}
                                    />
                                }
                                label="Active"
                                error={!!errors.isActive}
                            />
                            
                        </>
                    )}

                </DialogContent>
                <DialogActions>
                    <Button onClick={handleEditClose} color="primary">Cancel</Button>
                    <Button onClick={handleUpdateUser} color="primary">Update</Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
                <DialogTitle>Delete User</DialogTitle>
                <DialogContent>
                    <Typography>Are you sure you want to delete this user?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteDialog(false)} color="primary">Cancel</Button>
                    <Button onClick={handleDelete} color="primary">Confirm</Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar for Notifications */}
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
        </Container>
    );
};

export default UserView;
