
import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Menu,
  MenuItem,
  IconButton,
  Avatar,
  Tooltip,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Outlet } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useMyContext } from '../Components/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = React.useState(null);
  const [dropdownAnchorEl, setDropdownAnchorEl] = React.useState(null);
  const [studentMenuAnchorEl, setStudentMenuAnchorEl] = React.useState(null);
  const [booksMenuAnchorEl, setBooksMenuAnchorEl] = React.useState(null);
  const { state } = useMyContext();

  const open = Boolean(anchorEl);
  const userMenuOpen = Boolean(userMenuAnchorEl);
  const dropdownOpen = Boolean(dropdownAnchorEl);
  const studentMenuOpen = Boolean(studentMenuAnchorEl);
  const booksMenuOpen = Boolean(booksMenuAnchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleUserMenuOpen = (event) => setUserMenuAnchorEl(event.currentTarget);
  const handleUserMenuClose = () => setUserMenuAnchorEl(null);
  const handleDropdownOpen = (event) => setDropdownAnchorEl(event.currentTarget);
  const handleDropdownClose = () => setDropdownAnchorEl(null);
  const handleStudentMenuOpen = (event) => setStudentMenuAnchorEl(event.currentTarget);
  const handleStudentMenuClose = () => setStudentMenuAnchorEl(null);
  const handleBooksMenuOpen = (event) => setBooksMenuAnchorEl(event.currentTarget);
  const handleBooksMenuClose = () => setBooksMenuAnchorEl(null);

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose();
    handleDropdownClose();
    handleStudentMenuClose();
    handleBooksMenuClose();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    handleUserMenuClose();
  };

  const NAME = localStorage.getItem("USERNAME");
  const Role = +localStorage.getItem("RoleId");

  return (
    <>
      <AppBar position="static" sx={{ background: '#F5F5F5', color: '#333' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#1E88E5' }}>
            StudentWebsite
          </Typography>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, marginLeft: '20px', color: '#555' }}>
            {NAME}
          </Typography>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMenuOpen}
            sx={{ display: { xs: 'block', md: 'none' }, color: '#555' }}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            sx={{ display: { xs: 'block', md: 'none' } }}
          >
            <MenuItem onClick={() => handleNavigation('/')}>Home</MenuItem>
            <MenuItem onClick={() => handleNavigation('/home/view')}>View</MenuItem>
            <MenuItem onClick={() => handleNavigation('/student')}>Student</MenuItem>
            <MenuItem onClick={() => handleNavigation('/register')}>Register</MenuItem>
            <MenuItem onClick={() => handleNavigation('/books')}>Books</MenuItem>
            {Role === 1 && (
              <MenuItem onClick={() => handleNavigation('/adminview')}>Admin View</MenuItem>
            )}
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
          <Container
            sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, justifyContent: 'flex-end' }}
          >
            <Button color="inherit" onClick={() => handleNavigation('/home')} sx={{ color: '#555' }}>Home</Button>
           
              <Button color="inherit" onClick={() => handleNavigation('/home/view')}>AdminView</Button>
            
            <Button color="inherit" onClick={handleStudentMenuOpen} sx={{ color: '#555' }}>Student</Button>
            <Menu
              anchorEl={studentMenuAnchorEl}
              open={studentMenuOpen}
              onClose={handleStudentMenuClose}
            >
              <MenuItem onClick={() => handleNavigation('/home/studentlist')}>Student List</MenuItem>
              {Role === 1 && (
                <MenuItem onClick={() => handleNavigation('/home/addstudent')}>Add Student</MenuItem>
              )}
            </Menu>
            <Button color="inherit" onClick={handleBooksMenuOpen} sx={{ color: '#555' }}>Books</Button>
            <Menu
              anchorEl={booksMenuAnchorEl}
              open={booksMenuOpen}
              onClose={handleBooksMenuClose}
            >
              <MenuItem onClick={() => handleNavigation('/home/booklist')}>Book List</MenuItem>
              {Role === 1 && (
                <MenuItem onClick={() => handleNavigation('/home/addbook')}>Add Books</MenuItem>
              )}
            </Menu>
            {Role === 1 && (
              <Button color="inherit" onClick={() => handleNavigation('/home/register')} sx={{ color: '#555' }}>Register</Button>
            )}
            <Button color="inherit" onClick={() => handleNavigation('/')} sx={{ color: '#555' }}>Logout</Button>
          </Container>
          {NAME && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Tooltip title={`Logged in as ${NAME}`}>
                <IconButton onClick={handleUserMenuOpen} size="small" sx={{ ml: 2 }}>
                  <Avatar src="" alt={NAME} sx={{ bgcolor: '#1E88E5', color: '#fff' }}>{NAME[0]}</Avatar>
                </IconButton>
              </Tooltip>
              <Menu
                anchorEl={userMenuAnchorEl}
                open={userMenuOpen}
                onClose={handleUserMenuClose}
              >
                <MenuItem onClick={() => handleNavigation('/home/profile')}>Profile</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </Box>
          )}
        </Toolbar>
      </AppBar>
      <Outlet />
    </>
  );
};

export default Navbar;
