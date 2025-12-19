import axios from 'axios';
import { API_BASE_URL } from '@/shared/constants';
import {
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
  clearAuthStorage,
} from '@/shared/utils';

interface RefreshResponse {
  access_token: string;
  refresh_token: string;
}

/**
 * Refresh Token으로 새로운 Access Token 발급
 * - client.ts의 interceptor에서 호출
 * - 순환 참조 방지를 위해 별도 axios 인스턴스 사용
 */
export const refreshAccessToken = async (): Promise<string | null> => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    clearAuthStorage();
    return null;
  }

  try {
    // 순환 참조 방지: defaultAxios 대신 직접 axios 사용
    const response = await axios.post<RefreshResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refresh_token: refreshToken }
    );

    const { access_token, refresh_token } = response.data;

    // 새 토큰 저장
    setAccessToken(access_token);
    setRefreshToken(refresh_token);

    return access_token;
  } catch {
    // Refresh 실패 시 인증 정보 초기화
    clearAuthStorage();
    return null;
  }
};
