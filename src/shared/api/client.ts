import axios from 'axios';
import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '@/shared/constants';
import { getAccessToken, clearAuthStorage } from '@/shared/utils';
import { refreshAccessToken } from './auth';

// 확장된 config 타입 (retry 플래그 포함)
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// 동시 요청 처리를 위한 상태
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string | null) => void;
  reject: (error: AxiosError) => void;
}> = [];

// 대기 중인 요청들 처리
const processQueue = (error: AxiosError | null, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

export const defaultAxios: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor - 토큰 자동 첨부
defaultAxios.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token && token !== 'undefined') {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }

  return config;
});

// Response interceptor - 응답 데이터 언래핑 및 에러 처리
defaultAxios.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError) => {
    const originalRequest = error.config as CustomAxiosRequestConfig;

    // config가 없으면 에러 전파
    if (!originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response?.status;

    // 401 Unauthorized - 토큰 갱신 시도
    if (status === 401 && !originalRequest._retry) {
      // refresh 요청 자체가 401이면 무한 루프 방지
      if (originalRequest.url?.includes('/auth/refresh')) {
        clearAuthStorage();
        window.location.href = '/login';
        return Promise.reject(error);
      }

      // 이미 refresh 진행 중이면 대기열에 추가
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              if (token) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(defaultAxios(originalRequest));
              } else {
                reject(error);
              }
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();

        if (newToken) {
          // 대기 중인 요청들 처리
          processQueue(null, newToken);

          // 원래 요청 재시도
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return defaultAxios(originalRequest);
        } else {
          // Refresh 실패 - 로그인 페이지로
          processQueue(error, null);
          window.location.href = '/login';
          return Promise.reject(error);
        }
      } catch (refreshError) {
        processQueue(error, null);
        clearAuthStorage();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // 403 Forbidden - 권한 없음
    if (status === 403) {
      console.error('Access forbidden:', error.response?.data);
    }

    // 500+ Server Error
    if (status && status >= 500) {
      console.error('Server error:', error.response?.data);
    }

    return Promise.reject(error);
  }
);
