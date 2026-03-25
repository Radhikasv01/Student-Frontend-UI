// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Box } from '@mui/material';
// import Navbar from './Components/Navbar';
// import Home from './Components/Home';

// import Student from './Components/Student';
// import Register from './Components/Register';
// import Login from './Components/Login';
// import AdminView from './Components/AdminView';
// import { MyProvider } from './Components/AuthContext';
// import AddStudent from './Components/AddStudent';
// import StudentList from './Components/StudentList';
// import Profile from './Components/Profile';
// import AddBook from './Components/AddBook';
// import BookList from './Components/BookList';



// function App() {
//   return (
//     <MyProvider>
//     <Router>
//        <Box
//         sx={{
//           minHeight: '100vh', 
//           backgroundSize: 'cover', // Ensures the background covers the area
//           backgroundPosition: 'center',
//           background: 'linear-gradient(to right, #1ECBE1, #E1341E)', // Background gradient
//           display: 'flex',
//           flexDirection: 'column',
//         }}
//       >
  
//     <Routes>
//     <Route path="/" element={<Login />} />
//     <Route path="/home" element={<Navbar />}>
//       <Route path="/home" element={<Home />} />
//       <Route path="/home/student" element={<Student />} />
//       <Route path="/home/register" element={<Register />} />
//       <Route path="/home/view" element={<AdminView />} />
//       <Route path='/home/addstudent' element={<AddStudent/>}/>
//       <Route path='/home/studentlist' element={<StudentList/>}/>
//       <Route path='/home/profile' element={<Profile/>}/>
//       <Route path='/home/addbook' element={<AddBook/>}/>
//       <Route path='/home/booklist' element={<BookList/>}/>
//       </Route>
//     </Routes>
//     </Box>
//   </Router>
//   </MyProvider>
// );
// }

// export default App;



import React from 'react';
import { HashRouter  as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Student from './Components/Student';
import Register from './Components/Register';
import Login from './Components/Login';
import AdminView from './Components/AdminView';
import { MyProvider } from './Components/AuthContext';
import AddStudent from './Components/AddStudent';
import StudentList from './Components/StudentList';
import Profile from './Components/Profile';
import AddBook from './Components/AddBook';
import BookList from './Components/BookList';

function App() {
  return (
    <MyProvider>
      <Router>
        <Box
          sx={{
            minHeight: '100vh', 
            backgroundSize: 'cover', // Ensures the background covers the area
            backgroundPosition: 'center',
            background: 'linear-gradient(to right, #B2C9AB, #A4B8A6)', // Milder gradient colors
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Navbar />}>
              <Route path="/home" element={<Home />} />
              <Route path="/home/student" element={<Student />} />
              <Route path="/home/register" element={<Register />} />
              <Route path="/home/view" element={<AdminView />} />
              <Route path='/home/addstudent' element={<AddStudent />} />
              <Route path='/home/studentlist' element={<StudentList />} />
              <Route path='/home/profile' element={<Profile />} />
              <Route path='/home/addbook' element={<AddBook />} />
              <Route path='/home/booklist' element={<BookList />} />
            </Route>
          </Routes>
        </Box>
      </Router>
    </MyProvider>
  );
}

export default App;
