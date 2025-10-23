import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export function setAuthToken(token) {
  if (token) Cookies.set('token', token, { expires: 7 });
  else Cookies.remove('token');
}

export function getAuthHeaders() {
  const token = Cookies.get('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = axios.create({ baseURL: API_URL });

export default api;
