import { api } from './api';
export const login = credentials => api.post('/api/auth/login', credentials);
export const register = details => api.post('/api/auth/register', details);
export const refresh = refreshToken => api.post('/api/auth/refresh', {
  refreshToken
});
export const logout = (refreshToken, token) => api.post('/api/auth/logout', {
  refreshToken
}, token);
export const getCurrentUser = token => api.get('/api/auth/me', token);
export const changePassword = (payload, token) => api.post('/api/auth/change-password', payload, token);
export const createFaceChallenge = email => api.post('/api/auth/face/challenge', {
  email
});
export const completeFaceSignIn = payload => api.post('/api/auth/face/complete', payload);

