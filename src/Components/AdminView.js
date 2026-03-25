

import React, { useState, useEffect } from 'react';

import axiosInstance from './axios';
import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Box,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    InputAdornment,
    IconButton,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Snackbar,
    Alert,
    Pagination,
    Checkbox,
    FormControlLabel
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useMyContext } from "../Components/AuthContext";

const AdminView = () => {
    const [users, setUsers] = useState([]);
    const [editUser, setEditUser] = useState(null);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [userIdToDelete, setUserIdToDelete] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const { state } = useMyContext();

    const Id = +localStorage.getItem("Id");
    const Role = +localStorage.getItem("RoleId");

    // Snackbar State
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // 'success' or 'error'

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    // Validation States
    const [errors, setErrors] = useState({
        userName: '',
        Password: '',
        emailAddress: '',
        mobile: '',
        address: '',
        pincode: '',
        roleId: '',
        isActive: ''
    });

    useEffect(() => {
        fetchUsers();
    }, [currentPage, Role]);

    const fetchUsers = async () => {
        try {
            let url = '';
            if (Role === 1) {
                url = `Register/GetAll?pageNumber=${currentPage}&pageSize=${itemsPerPage}`;
            } else {
                url = `Register/GetById?Id=${Id}`;
            }

            const response = await axiosInstance.get(url);

            if (Role === 1) {
                setUsers(response.data.register || []);
                setTotalPages(Math.ceil(response.data.totalCount / itemsPerPage));
            } else {
                setUsers([response.data.register]);
                setTotalPages(1);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    const handleEditClick = (user) => {
        setEditUser(user);
        setOpenEditDialog(true);
    };

    const handleEditClose = () => {
        setOpenEditDialog(false);
        setEditUser(null);
        setErrors({
            userName: '',
            Password: '',
            emailAddress: '',
            mobile: '',
            address: '',
            pincode: '',
            roleId: '',
            isActive: ''
        });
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
            await axiosInstance.put('Register/Update', editUser);
            fetchUsers();
            handleEditClose();
            setSnackbarMessage('User updated successfully!');
            setSnackbarSeverity('success');
        } catch (error) {
            console.error("Error updating user:", error);
            setSnackbarMessage('Error updating user');
            setSnackbarSeverity('error');
        } finally {
            setSnackbarOpen(true);
        }
    };

    const handleDeleteConfirmation = (userId) => {
                if (userId === Id) {
                    setSnackbarMessage('You cannot delete your own account.');
                    setSnackbarSeverity('error');
                    setSnackbarOpen(true);
                    return;
                }
                setUserIdToDelete(userId);
                setOpenDeleteDialog(true);
            };
        
            const handleDelete = async () => {
                if (userIdToDelete === null) return;
                try {
                    await axiosInstance.delete(`Register/Delete?id=${userIdToDelete}`);
                    setUsers(users.filter(user => user.id !== userIdToDelete));
                    setSnackbarMessage('User deleted successfully!');
                    setSnackbarSeverity('success');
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

    // Handle page change from Pagination component
    const handlePageChange = (event, newPage) => {
        setCurrentPage(newPage);
    };

    return (
        <Container>
            <Typography variant="h4" align="center" sx={{ mt: 4 }}>
                {Role === 1 ? 'All Registered Users' : 'Your Profile'}
            </Typography>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Username</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Mobile</TableCell>
                            <TableCell>Address</TableCell>
                            <TableCell>Pincode</TableCell>
                            <TableCell>Is Active</TableCell>
                            {Role === 1 && (
                                <TableCell>Role</TableCell>
                            )}
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {Array.isArray(users) && users.length > 0 ? (
                            users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.userName}</TableCell>
                                    <TableCell>{user.emailAddress}</TableCell>
                                    <TableCell>{user.mobile}</TableCell>
                                    <TableCell>{user.address}</TableCell>
                                    <TableCell>{user.pincode}</TableCell>
                                    <TableCell>{user.isActive ? "Yes" : "No"}</TableCell>
                                    {Role === 1 && (
                                        <TableCell>{user.roleId === 1 ? 'Admin' : 'User'}</TableCell>
                                    )}
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            onClick={() => handleEditClick(user)}
                                            sx={{ mr: 1 }}
                                        >
                                            Edit
                                        </Button>
                                        {Role === 1 && user.id !== Id && (
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                onClick={() => handleDeleteConfirmation(user.id)}
                                            >
                                                Delete
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} align="center">No users found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
                <Button
                    onClick={() => handlePageChange(null, 1)}
                    disabled={currentPage === 1}
                    sx={{ mr: 2 }}
                    variant="outlined"
                    color="primary"
                >
                    First
                </Button>
                <Button
                    onClick={() => handlePageChange(null, currentPage - 1)}
                    disabled={currentPage === 1}
                    sx={{ mr: 2 }}
                    variant="outlined"
                    color="primary"
                >
                    Previous
                </Button>
                <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    color="primary"
                    sx={{ mx: 2 }}
                />
                <Button
                    onClick={() => handlePageChange(null, currentPage + 1)}
                    disabled={currentPage === totalPages}
                    sx={{ ml: 2 }}
                    variant="outlined"
                    color="primary"
                >
                    Next
                </Button>
                <Button
                    onClick={() => handlePageChange(null, totalPages)}
                    disabled={currentPage === totalPages}
                    sx={{ ml: 2 }}
                    variant="outlined"
                    color="primary"
                >
                    Last
                </Button>
            </Box>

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
                    <Button onClick={handleEditClose}>Cancel</Button>
                    <Button onClick={handleUpdateUser} color="primary">Update</Button>
                </DialogActions>
            </Dialog>

            {/* Delete User Dialog */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    Are you sure you want to delete this user?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="secondary">Delete</Button>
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

export default AdminView;

