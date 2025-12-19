import { useAtom } from 'jotai';
import { userAtom, accessTokenAtom, refreshTokenAtom } from '../store';
import type { User, AuthResponse } from '../types';
import { clearAuthStorage } from '@/shared/utils';

/**
 * useAuth: 인증 상태 접근 및 조작을 위한 커스텀 훅
 * userAtom에서 파생된 값들을 한 곳에서 제공하여 코드 중복을 줄임
 */
export const useAuth = () => {
  const [user, setUser] = useAtom(userAtom);
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);
  const [refreshToken, setRefreshToken] = useAtom(refreshTokenAtom);

  const setAuth = (data: AuthResponse) => {
    setUser(data.user);
    setAccessToken(data.access_token);
    setRefreshToken(data.refresh_token);
  };

  const updateUser = (userData: User) => {
    setUser(userData);
  };

  const clearAuth = () => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    clearAuthStorage();
  };

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated: !!accessToken,
    setAuth,
    updateUser,
    clearAuth,
  };
};
