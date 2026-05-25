import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'http://localhost:5000/api/tasks',
  headers: {
    'Content-Type': 'application/json',
  }
});

export default axiosClient;