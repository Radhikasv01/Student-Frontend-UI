


import React, { useState } from 'react';
import axiosInstance from './axios';
import {
  TextField,
  Button,
  Container,
  Typography,
  Grid,
  Paper,
  Snackbar,
  Alert,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
  const [student, setStudent] = useState({
    StudentName: '',
    StudentEmail: '',
    StudentDepartment: '',
    StudentJoiningDate: '',
    StudentWeight: '',
    StudentHeight: '',
    BloodGroup: '',
    IsActive: true
  });

  const [errors, setErrors] = useState({
    StudentName: false,
    StudentEmail: false,
    StudentDepartment: false,
    StudentJoiningDate: false,
    StudentWeight: false,
    StudentHeight: false,
    BloodGroup: false
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // 'success' or 'error'
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {
      StudentName: !student.StudentName,
      StudentEmail: !student.StudentEmail || !/^[\w-]+(\.[\w-]+)*@[\w-]+\.[a-zA-Z]{2,}$/.test(student.StudentEmail),
      StudentDepartment: !student.StudentDepartment,
      StudentJoiningDate: !student.StudentJoiningDate,
      StudentWeight: !student.StudentWeight,
      StudentHeight: !student.StudentHeight,
      BloodGroup: !student.BloodGroup
    };
    setErrors(newErrors);
    return !Object.values(newErrors).includes(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setStudent(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axiosInstance.post('Student/Add', student);
      setSnackbarMessage('Student added successfully!');
      setSnackbarSeverity('success');
      setStudent({
        StudentName: '',
        StudentEmail: '',
        StudentDepartment: '',
        StudentJoiningDate: '',
        StudentWeight: '',
        StudentHeight: '',
        BloodGroup: '',
        IsActive: true
      });

      setTimeout(() => {
        navigate('/home/studentlist');
      }, 1000);
    } catch (error) {
      setSnackbarMessage('Error adding student: ' + (error.response?.data || error.message));
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleCancel = () => {
    setStudent({
      StudentName: '',
      StudentEmail: '',
      StudentDepartment: '',
      StudentJoiningDate: '',
      StudentWeight: '',
      StudentHeight: '',
      BloodGroup: '',
      IsActive: true
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4, backgroundColor: 'white' }}>
        <Typography variant="h4" gutterBottom>
          Add Student
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Name"
                name="StudentName"
                value={student.StudentName}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.StudentName}
                helperText={errors.StudentName ? 'Name is required' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                name="StudentEmail"
                value={student.StudentEmail}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.StudentEmail}
                helperText={errors.StudentEmail ? 'Valid email address is required (e.g., example@gmail.com)' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Department"
                name="StudentDepartment"
                value={student.StudentDepartment}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.StudentDepartment}
                helperText={errors.StudentDepartment ? 'Department is required' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Joining Date"
                type="date"
                name="StudentJoiningDate"
                value={student.StudentJoiningDate}
                onChange={handleChange}
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                required
                error={errors.StudentJoiningDate}
                helperText={errors.StudentJoiningDate ? 'Joining date is required' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Weight"
                type="number"
                name="StudentWeight"
                value={student.StudentWeight}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.StudentWeight}
                helperText={errors.StudentWeight ? 'Weight is required' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Height"
                type="number"
                name="StudentHeight"
                value={student.StudentHeight}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.StudentHeight}
                helperText={errors.StudentHeight ? 'Height is required' : ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Blood Group"
                name="BloodGroup"
                value={student.BloodGroup}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                error={errors.BloodGroup}
                helperText={errors.BloodGroup ? 'Blood group is required' : ''}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={student.IsActive}
                    onChange={handleChange}
                    name="IsActive"
                    color="primary"
                  />
                }
                label="Active"
              />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary" sx={{ mr: 2 }}>
                Add Student
              </Button>
              <Button type="button" variant="outlined" color="secondary" onClick={handleCancel}>
                Cancel
              </Button>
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

export default AddStudent;
