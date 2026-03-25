import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://localhost:7005/api/', // Replace with your base URL
});

export default axiosInstance;
