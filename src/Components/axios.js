import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://student-api-7n6y.onrender.com/api', // Replace with your base URL
});

export default axiosInstance;
