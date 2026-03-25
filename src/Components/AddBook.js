
import React, { useState, useEffect } from 'react';
import axiosInstance from './axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import {
  Container,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Grid,
  Box,
  Checkbox,
  FormControlLabel,
  FormHelperText
} from '@mui/material';

const AddBook = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [bookName, setBookName] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [loading, setLoading] = useState(true);
  const [studentError, setStudentError] = useState(false); // Add state for student error
  const [bookNameError, setBookNameError] = useState(false); // Add state for book name error
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axiosInstance.get('Student/GetAll');
        setStudents(response.data.students || []);
      } catch (error) {
        console.error('Error fetching students:', error);
        setSnackbarMessage('Failed to load students');
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleStudentChange = (event) => {
    setSelectedStudent(event.target.value);
    setStudentError(false); // Clear student error when a selection is made
  };

  const handleAddBook = async () => {
    let hasError = false;

    // Validation check for student and bookName
    if (!selectedStudent) {
      setStudentError(true);
      setSnackbarMessage('Please select a student');
      setSnackbarSeverity('warning');
      hasError = true;
    }

    if (!bookName.trim()) {
      setBookNameError(true);
      setSnackbarMessage('Book name is required');
      setSnackbarSeverity('warning');
      hasError = true;
    }

    if (hasError) {
      setSnackbarOpen(true);
      return;
    }

    try {
      await axiosInstance.post('StudentBook/Add', {
        studentId: selectedStudent,
        bookName,
        isActive
      });
      setSnackbarMessage('Book added successfully!');
      setSnackbarSeverity('success');
      // Redirect to BookList page after successful addition
      navigate('/home/booklist'); // Adjust the path to your BookList route
      // Clear the form after successful addition
      setSelectedStudent('');
      setBookName('');
      setIsActive(true);
    } catch (error) {
      console.error('Error adding book:', error);
      setSnackbarMessage('Error adding book');
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleCancel = () => {
    // Clear the form and close the dialog
    setSelectedStudent('');
    setBookName('');
    setIsActive(true);
    setStudentError(false); // Clear student error when cancelled
    setBookNameError(false); // Clear book name error when cancelled
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" sx={{ mt: 4, mb: 2, color: '#3f51b5' }}>
        Add Book
      </Typography>
      {loading ? (
        <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4, color: '#3f51b5' }} />
      ) : (
        <Box sx={{ mt: 2, p: 3, borderRadius: 2, boxShadow: 2, backgroundColor: '#f5f5f5' }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth error={studentError}>
                <InputLabel>Student</InputLabel>
                <Select
                  value={selectedStudent}
                  onChange={handleStudentChange}
                  label="Student"
                >
                  {students.map((student) => (
                    <MenuItem key={student.id} value={student.id}>
                      {student.studentName}
                    </MenuItem>
                  ))}
                </Select>
                {studentError && (
                  <FormHelperText>Selecting a student is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Book Name"
                variant="outlined"
                fullWidth
                value={bookName}
                onChange={(e) => {
                  setBookName(e.target.value);
                  setBookNameError(false); // Clear book name error on input change
                }}
                sx={{ mb: 2 }}
                error={bookNameError}
                helperText={bookNameError ? 'Book name is required' : ''}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Is Active"
                />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddBook}
                  sx={{ bgcolor: '#3f51b5', '&:hover': { bgcolor: '#303f9f' } }}
                >
                  Add Book
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCancel}
                  sx={{ borderColor: '#f50057', color: '#f50057', '&:hover': { borderColor: '#c51162', color: '#c51162' } }}
                >
                  Cancel
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      )}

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

export default AddBook;
