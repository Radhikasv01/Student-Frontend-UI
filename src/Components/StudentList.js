

import React, { useEffect, useState } from 'react';
import axiosInstance from './axios';
import { useMyContext } from "../Components/AuthContext";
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
    FormControlLabel,
    Checkbox,
    Snackbar,
    Alert,
    Pagination
} from '@mui/material';
import { ArrowBackIosNew, ArrowForwardIos, FirstPage, LastPage } from '@mui/icons-material';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [books, setBooks] = useState([]);
    const [editStudent, setEditStudent] = useState(null);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [studentIdToDelete, setStudentIdToDelete] = useState(null);
    const [deleteError, setDeleteError] = useState(null);
    const [deleteMode, setDeleteMode] = useState('confirm');
    const { state } = useMyContext();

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
        name: '',
        email: '',
        department: '',
        weight: '',
        height: '',
        bloodGroup: ''
    });

    useEffect(() => {
        fetchStudents();
        fetchBooks();
    }, [currentPage]);

    const fetchStudents = async () => {
        try {
            const response = await axiosInstance.get(`Student/GetAll?pageNumber=${currentPage}&pageSize=${itemsPerPage}`);
            if (response.data && response.data.students) {
                setStudents(response.data.students);
                setTotalPages(Math.ceil(response.data.totalCount / itemsPerPage)); // Adjust for correct total count
            } else {
                console.error("Unexpected API response format", response.data);
            }
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    const fetchBooks = async () => {
        try {
            const response = await axiosInstance.get('StudentBook/GetAll');
            setBooks(response.data.allbooks || []);
        } catch (error) {
            console.error("Error fetching books:", error);
        }
    };

    const handleEditClick = (student) => {
        setEditStudent(student);
        setOpenEditDialog(true);
    };
const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(new Date(dateString));
};

    const handlePageChange = (event, newPage) => {
        setCurrentPage(newPage);
    };

    const handleEditClose = () => {
        setOpenEditDialog(false);
        setEditStudent(null);
        setErrors({
            name: '',
            email: '',
            department: '',
            weight: '',
            height: '',
            bloodGroup: '',
            joiningDate: '',
            
        });
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = { ...errors };

        if (!editStudent?.studentName) {
            newErrors.name = 'Name is required';
            valid = false;
        } else {
            newErrors.name = '';
        }

        if (!editStudent?.studentEmail) {
            newErrors.email = 'Email is required';
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editStudent.studentEmail)) {
            newErrors.email = 'Email is invalid';
            valid = false;
        } else {
            newErrors.email = '';
        }

        if (!editStudent?.studentDepartment) {
            newErrors.department = 'Department is required';
            valid = false;
        } else {
            newErrors.department = '';
        }

        if (!editStudent?.studentWeight) {
            newErrors.weight = 'Weight is required';
            valid = false;
        } else {
            newErrors.weight = '';
        }

        if (!editStudent?.studentHeight) {
            newErrors.height = 'Height is required';
            valid = false;
        } else {
            newErrors.height = '';
        }

        if (!editStudent?.bloodGroup) {
            newErrors.bloodGroup = 'Blood Group is required';
            valid = false;
        } else {
            newErrors.bloodGroup = '';
        }
        if (!editStudent?.studentJoiningDate) {
            newErrors.joiningDate = 'Joining Date is required';
            valid = false;
        } else {
            newErrors.joiningDate = '';
        }
        setErrors(newErrors);
        return valid;
    };


    const handleUpdateStudent = async () => {
        if (!validateForm()) return;

        try {
            await axiosInstance.put('Student/Update', editStudent);
            fetchStudents();
            handleEditClose();
            setSnackbarMessage('Student updated successfully!');
            setSnackbarSeverity('success');
        } catch (error) {
            console.error("Error updating student:", error);
            setSnackbarMessage('Error updating student');
            setSnackbarSeverity('error');
        } finally {
            setSnackbarOpen(true);
        }
    };

    const handleDeleteConfirmation = (studentId) => {
        const isStudentInUse = books.some(book => book.studentId === studentId);
        if (isStudentInUse) {
            setDeleteError("This student is associated with books and cannot be deleted.");
            setDeleteMode('message');
        } else {
            setStudentIdToDelete(studentId);
            setDeleteError(null);
            setDeleteMode('confirm');
        }
        setOpenDeleteDialog(true);
    };

    const handleDelete = async () => {
        if (studentIdToDelete === null) return;

        try {
            const response = await axiosInstance.delete('Student/Delete', {
                params: {
                    id: studentIdToDelete
                }
            });

            if (response.status === 200) {
                setStudents(students.filter(student => student.id !== studentIdToDelete));
                setSnackbarMessage(response.data.response.message);
                setSnackbarSeverity('success');
            } else {
                setSnackbarMessage('Failed to delete student. Please try again.');
                setSnackbarSeverity('error');
            }
        } catch (error) {
            console.error("Error deleting student:", error);
            setSnackbarMessage('Error deleting student');
            setSnackbarSeverity('error');
        } finally {
            setOpenDeleteDialog(false);
            setStudentIdToDelete(null);
            setSnackbarOpen(true);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    // Handlers for Pagination Buttons
    const handleFirstPage = () => {
        if (currentPage > 1) setCurrentPage(1);
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handleLastPage = () => {
        if (currentPage < totalPages) setCurrentPage(totalPages);
    };

    const Role = +localStorage.getItem("RoleId");

    return (
        <Container>
            <Typography variant="h4" align="center" sx={{ mt: 4 }}>Student List</Typography>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Department</TableCell>
                            <TableCell>Joining Date</TableCell>
                            <TableCell>Weight</TableCell>
                            <TableCell>Height</TableCell>
                            <TableCell>Blood Group</TableCell>
                            <TableCell>Active</TableCell>
                            {Role === 1 && ( <TableCell>Actions</TableCell>)}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {students.length > 0 ? (
                            students.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell>{student.studentName}</TableCell>
                                    <TableCell>{student.studentEmail}</TableCell>
                                    <TableCell>{student.studentDepartment}</TableCell>
                                    <TableCell>{formatDate(student.studentJoiningDate)}</TableCell>
                                    <TableCell>{student.studentWeight}</TableCell>
                                    <TableCell>{student.studentHeight}</TableCell>
                                    <TableCell>{student.bloodGroup}</TableCell>
                                    <TableCell>{student.isActive ? "Yes" : "No"}</TableCell>
                                    <TableCell>
                                        {Role === 1 && (
                                            <>
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    onClick={() => handleEditClick(student)}
                                                    sx={{ mr: 1 }}
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    color="secondary"
                                                    onClick={() => handleDeleteConfirmation(student.id)}
                                                >
                                                    Delete
                                                </Button>
                                            </>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={9} align="center">No students found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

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

            {/* Edit Student Dialog */}
            <Dialog open={openEditDialog} onClose={handleEditClose}>
                <DialogTitle>Edit Student</DialogTitle>
                <DialogContent>
                    {editStudent && (
                        <>
                            <TextField
                                autoFocus
                                margin="dense"
                                label="Name"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editStudent.studentName}
                                onChange={(e) => setEditStudent({ ...editStudent, studentName: e.target.value })}
                                error={!!errors.name}
                                helperText={errors.name}
                            />
                            <TextField
                                margin="dense"
                                label="Email"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editStudent.studentEmail}
                                onChange={(e) => setEditStudent({ ...editStudent, studentEmail: e.target.value })}
                                error={!!errors.email}
                                helperText={errors.email}
                            />
                            <TextField
                                margin="dense"
                                label="Department"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editStudent.studentDepartment}
                                onChange={(e) => setEditStudent({ ...editStudent, studentDepartment: e.target.value })}
                                error={!!errors.department}
                                helperText={errors.department}
                            />
                            <TextField
                                margin="dense"
                                label="Weight"
                                type="number"
                                fullWidth
                                variant="outlined"
                                value={editStudent.studentWeight}
                                onChange={(e) => setEditStudent({ ...editStudent, studentWeight: e.target.value })}
                                error={!!errors.weight}
                                helperText={errors.weight}
                            />
                            <TextField
                                margin="dense"
                                label="Height"
                                type="number"
                                fullWidth
                                variant="outlined"
                                value={editStudent.studentHeight}
                                onChange={(e) => setEditStudent({ ...editStudent, studentHeight: e.target.value })}
                                error={!!errors.height}
                                helperText={errors.height}
                            />
                            <TextField
                                margin="dense"
                                label="Blood Group"
                                type="text"
                                fullWidth
                                variant="outlined"
                                value={editStudent.bloodGroup}
                                onChange={(e) => setEditStudent({ ...editStudent, bloodGroup: e.target.value })}
                                error={!!errors.bloodGroup}
                                helperText={errors.bloodGroup}
                            />
                            <TextField
                                 margin="dense"
                                 label="Joining Date"
                                 type="date"
                                 fullWidth
                                 variant="outlined"
                                 value={editStudent?.studentJoiningDate || ''}
                                 onChange={(e) => setEditStudent({ ...editStudent, studentJoiningDate: e.target.value })}
                                 error={!!errors.joiningDate}
                                 helperText={errors.joiningDate}
                             />

                            
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={editStudent.isActive || false}
                                        onChange={(e) => setEditStudent({ ...editStudent, isActive: e.target.checked })}
                                    />
                                }
                                label="Active"
                            />
                        </>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleEditClose}>Cancel</Button>
                    <Button onClick={handleUpdateStudent} color="primary">Update</Button>
                </DialogActions>
            </Dialog>

            {/* Delete Student Dialog */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    {deleteMode === 'message' ? (
                        <Typography color="error">{deleteError}</Typography>
                    ) : (
                        <Typography>Are you sure you want to delete this student?</Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
                    {deleteMode === 'confirm' && (
                        <Button onClick={handleDelete} color="secondary">Delete</Button>
                    )}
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

export default StudentList;

