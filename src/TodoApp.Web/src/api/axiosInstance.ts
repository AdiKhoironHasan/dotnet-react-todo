import axios from 'axios';

import type { ApiError } from '@/types/api';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const apiError: ApiError = error.response?.data ?? {
        type: 'NetworkError',
        title: 'A network error occurred',
        status: 0,
      };
      return Promise.reject(apiError);
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
