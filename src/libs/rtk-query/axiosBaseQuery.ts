import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import type { RootState } from '@/redux/store';
import { clientAxios } from '@/libs/axios';

export type ServerResponse<T> = {
  code: 200 | 400 | 401 | 403 | 404 | 500 | number;
  message: string;
  data: T;
  success: boolean;
  error?: string;
};

export const axiosBaseQuery
  = (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' },
  ): BaseQueryFn<
    {
      url: string;
      method: AxiosRequestConfig['method'];
      data?: AxiosRequestConfig['data'];
      params?: AxiosRequestConfig['params'];
      headers?: AxiosRequestConfig['headers'];
    },
    unknown,
    unknown
  > =>
    async ({ url, method, data, params, headers }, { getState }) => {
      try {
        const token = (getState() as RootState).authSlice.token;

        const result: AxiosResponse<ServerResponse<unknown>> = await clientAxios({
          url: baseUrl + url,
          method,
          data,
          params,
          headers: {
            ...(token && { Authorization: `Bearer ${token}` }),
            ...headers, // Merge custom headers from endpoint
          },
        });

        if (result.headers['content-type'] === 'application/pdf') {
          const newObj = { data: result.data };
          return newObj;
        }

        return { data: result.data.data };
      } catch (err: unknown) {
        const axiosError: AxiosError = err as AxiosError;
        return {
          error: {
            status: axiosError.response?.status,
            data: axiosError.response?.data || axiosError.message,
          },
        };
      }
    };
