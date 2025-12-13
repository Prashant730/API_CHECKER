// API Configuration
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.MODE === 'production'
    ? 'https://api-checker-backend.onrender.com/api'
    : 'http://localhost:3001/api')

export default API_BASE_URL
