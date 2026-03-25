
import React, { useState, useEffect } from 'react';
import { Container, Paper, IconButton } from '@mui/material';
import { ArrowBack, ArrowForward } from '@mui/icons-material';

// Sample image URLs for demonstration
const imageUrls = [
  'https://images.pexels.com/photos/7092350/pexels-photo-7092350.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  'https://img.freepik.com/premium-photo/group-college-students-raising-their-hands-ask-teacher-during-class_592794-1039.jpg',
  'https://th.bing.com/th/id/R.fe37f790da5d0c9b1724cbdccbf9e0b7?rik=vIVMU%2be%2bf1fB0Q&riu=http%3a%2f%2fwww.aaascholarships.org%2fwp-content%2fuploads%2f2015%2f12%2fStudents-in-classroom.jpg&ehk=eCij%2b%2bBOsmz8czBO74F1E6nuDL9ZGTqW4UcOtzBY2wI%3d&risl=&pid=ImgRaw&r=0',
  'https://img.freepik.com/premium-photo/free-photo-primary-students-class_927961-1212.jpg',
  'https://img.freepik.com/premium-photo/free-photo-primary-students-class_927961-1261.jpg'
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically transition to the next image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + imageUrls.length) % imageUrls.length);
  };

  return (
    <Container component="main" maxWidth="lg" style={{ marginTop: '70px', position: 'relative', overflow: 'hidden' }}>
      <Paper elevation={3} style={{ position: 'relative', overflow: 'hidden', width: '80%', height: '400px', margin: '0 auto' }}>
        <img
          src={imageUrls[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease-in-out' }}
        />
        <IconButton
          onClick={handlePrev}
          style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', zIndex: 1 }}
        >
          <ArrowBack />
        </IconButton>
        <IconButton
          onClick={handleNext}
          style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', zIndex: 1 }}
        >
          <ArrowForward />
        </IconButton>
      </Paper>
    </Container>
  );
};

export default Carousel;
