import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/auth';

export const authAPI = {
  register: (email, password) => {
    return axios.post(`${API_BASE_URL}/register`, { email, password });
  },

  verifyEmail: (email, verificationCode) => {
    return axios.post(`${API_BASE_URL}/verify-email`, { email, verificationCode });
  },

  login: (email, password) => {
    return axios.post(`${API_BASE_URL}/login`, { email, password });
  },

  resendCode: (email) => {
    return axios.post(`${API_BASE_URL}/resend-code`, { email });
  }
};
