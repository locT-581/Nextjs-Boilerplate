import { setToken } from '@/redux/features/authSlice';
import { store } from '@/redux/store';
import type { AxiosError, AxiosRequestConfig } from 'axios';
import axios from 'axios';

type ExtendedAxiosRequestConfig = {
  _retry?: boolean;
} & AxiosRequestConfig;

export type ApiResponse<T = unknown> = {
  code: number;
  message: string;
  data: T;
  timestamp: string;
  path: string;
};

export const clientAxios = axios.create();

// Add a response interceptor to handle errors globally
clientAxios.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    console.error('🚀 ~ error: AxiosError', error);
    const originalRequest = error.config as ExtendedAxiosRequestConfig;

    // Handle the error response
    let errorMessage = 'An error occurred while processing the request.';
    let errorDetails: unknown = {};

    if (error.response) {
      // The server responded with a status code outside the range of 2xx
      errorMessage = `Server Error: ${error.response.status} - ${error.message}`;
      errorDetails = {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers,
        config: error.config, // Configuration of the request that caused the error
      };
    } else if (error.request) {
      // The request was made but no response was received
      errorMessage = 'No response received from the server.';
      errorDetails = {
        request: error.request,
        config: error.config, // Configuration of the request that caused the error
      };
    } else {
      // An error occurred while setting up the request (e.g., incorrect URL)
      errorMessage = `Request setup error: ${error.message}`;
      errorDetails = {
        message: error.message,
        config: error.config, // Configuration of the request that caused the error
      };
    }

    // When token is terminated, sign out the user
    if (error.response?.status === 401 && (error.response?.data as ApiResponse<null>).message === 'token_terminated') {
      // Clear token from Redux store
      store.dispatch(setToken(undefined));
      localStorage.clear();
    }

    // Check if error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // Get new token from NextAuth refresh endpoint
        const refreshResponse = await axios.post('/api/auth/refresh-token');

        // If refresh was successful, update the Authorization header and Redux store
        if (refreshResponse.data.data?.access_token) {
          const newToken = refreshResponse.data.data.access_token;

          // Update Redux store with new token
          store.dispatch(setToken(newToken));

          // Update the Authorization header for the retry request
          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          };
        }
        // Retry original request with new token
        return clientAxios(originalRequest);
      } catch (refreshError) {
        // Handle refresh token failure (e.g., logout user)
        console.error('Token refresh failed, user may need to re-authenticate', refreshError);

        // Clear token from Redux store on refresh failure
        store.dispatch(setToken(undefined));

        return Promise.reject(refreshError);
      }
    }

    // Log the error to the console for debugging purposes
    console.error('🚀 ~ Axios Interceptor Error:', {
      message: errorMessage,
      details: errorDetails,
    });

    // Capture the error with Sentry, including additional context
    // Sentry.captureException(new AxiosError(errorMessage), {
    //   extra: {
    //     ...errorDetails,
    //     info: errorDetails.data.message,
    //   },
    // });

    // Reject the Promise with the original error object
    return Promise.reject(error.response?.data || error);
  },
);
