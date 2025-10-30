import axios from 'axios';
const instance = axios.create({
  baseURL: 'https://fakestoreapi.com', // Replace with your API base URL
});

export default instance;
