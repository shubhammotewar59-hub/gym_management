import axios from 'axios';

// On Vercel, the API is served from the same origin.
// In development, Next.js API routes are also on port 3000.
export const api = axios.create({
  baseURL: '/api',
});
