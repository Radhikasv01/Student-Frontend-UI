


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
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Snackbar,
  Alert,
  CircularProgress,
  Select,
  FormControl,
  InputLabel,
  Box,
  IconButton,
  Paper,
  Checkbox,
  Pagination
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useMyContext } from '../Components/AuthContext';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [hasSearched, setHasSearched] = useState(false);
  const [errors, setErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const { state } = useMyContext();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchBooks = async (filterId = '', pageNumber = 1, pageSize = 5) => {
    try {
      setLoading(true);
      const url = filterId
        ? `StudentBook/GetByFilter?Id=${filterId}&pageNumber=${pageNumber}&pageSize=${pageSize}`
        : `StudentBook/GetAll?pageNumber=${pageNumber}&pageSize=${pageSize}`;
      const response = await axiosInstance.get(url);
      const fetchedBooks = response.data.allbooks || [];
      setBooks(fetchedBooks);
      setFilteredBooks(fetchedBooks);
      setTotalPages(Math.ceil(response.data.totalCount / pageSize)); // Adjust for correct total count
      setHasSearched(true);
    } catch (error) {
      console.error('Error fetching books:', error);
      setSnackbarMessage('Failed to load books');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axiosInstance.get('Student/GetAll');
      setStudents(response.data.students || []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setSnackbarMessage('Failed to load students');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleEdit = (book) => {
    setCurrentBook(book);
    setEditDialogOpen(true);
    setErrors({}); // Clear errors when opening the dialog
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`StudentBook/Delete?id=${id}`);
      setBooks(books.filter((book) => book.id !== id));
      setFilteredBooks(filteredBooks.filter((book) => book.id !== id));
      setSnackbarMessage('Book deleted successfully!');
      setSnackbarSeverity('success');
    } catch (error) {
      console.error('Error deleting book:', error);
      setSnackbarMessage('Error deleting book');
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleUpdate = async () => {
    // Validate input
    if (!currentBook.bookName.trim()) {
      setErrors({ bookName: 'Book name is required' });
      return;
    }

    try {
      await axiosInstance.put('StudentBook/Update', currentBook);
      setBooks(books.map((book) => (book.id === currentBook.id ? currentBook : book)));
      setFilteredBooks(filteredBooks.map((book) => (book.id === currentBook.id ? currentBook : book)));
      setEditDialogOpen(false);
      setSnackbarMessage('Book updated successfully!');
      setSnackbarSeverity('success');
    } catch (error) {
      console.error('Error updating book:', error);
      setSnackbarMessage('Error updating book');
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
    }
  };

  const handleSearch = () => {
    fetchBooks(selectedStudentId, currentPage);
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    fetchBooks(selectedStudentId, newPage);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const getStudentNameById = (id) => {
    const student = students.find((student) => student.id === id);
    return student ? student.studentName : 'Unknown';
  };

  const Role = +localStorage.getItem('RoleId');

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" sx={{ mb: 4, color: '#3f51b5' }}>
        Book List
      </Typography>
      <Box display="flex" justifyContent="center" mb={4}>
        <FormControl sx={{ mr: 2, width: '300px' }}>
          <InputLabel>Student</InputLabel>
          <Select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            label="Student"
          >
            <MenuItem value="">All Students</MenuItem>
            {students.map((student) => (
              <MenuItem key={student.id} value={student.id}>
                {student.studentName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" color="primary" onClick={handleSearch}>
          Search
        </Button>
      </Box>
      {loading ? (
        <CircularProgress sx={{ display: 'block', mx: 'auto', color: '#3f51b5' }} />
      ) : hasSearched && filteredBooks.length > 0 ? (
        <>
          <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Book Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Student Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Is Active</TableCell>
                  {Role === 1 && (<TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>)}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredBooks.map((book) => (
                  <TableRow key={book.id} sx={{ '&:nth-of-type(even)': { backgroundColor: '#f5f5f5' } }}>
                    <TableCell>{book.bookName}</TableCell>
                    <TableCell>{getStudentNameById(book.studentId)}</TableCell>
                    <TableCell>{book.isActive ? 'Yes' : 'No'}</TableCell>
                    {Role === 1 && (
                      <TableCell>
                        <Box display="flex" gap={1}>
                          <IconButton onClick={() => handleEdit(book)} color="primary">
                            <EditIcon />
                          </IconButton>
                          <IconButton onClick={() => handleDelete(book.id)} color="secondary">
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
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
        </>
      ) : hasSearched ? (
        <Typography align="center">No books found for the selected student.</Typography>
      ) : null}

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Book</DialogTitle>
        <DialogContent>
          <TextField
            label="Book Name"
            value={currentBook?.bookName || ''}
            onChange={(e) => {
              const bookName = e.target.value;
              setCurrentBook({ ...currentBook, bookName });
              if (bookName.trim()) {
                setErrors((prevErrors) => ({ ...prevErrors, bookName: '' }));
              }
            }}
            fullWidth
            margin="normal"
            error={Boolean(errors.bookName)}
            helperText={errors.bookName}
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Student</InputLabel>
            <Select
              value={currentBook?.studentId || ''}
              onChange={(e) => setCurrentBook({ ...currentBook, studentId: e.target.value })}
              label="Student"
            >
              {students.map((student) => (
                <MenuItem key={student.id} value={student.id}>
                  {student.studentName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <Box display="flex" alignItems="center">
              <InputLabel sx={{ position: 'absolute', left: -9999 }}>Is Active</InputLabel>
              <Checkbox
                checked={currentBook?.isActive || false}
                onChange={(e) => setCurrentBook({ ...currentBook, isActive: e.target.checked })}
                color="primary"
              />
              <Typography variant="body1" sx={{ ml: 1 }}>
                {currentBook?.isActive ? 'IsActive' : 'IsActive'}
              </Typography>
            </Box>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleUpdate} color="primary">
            Update
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default BookList;
