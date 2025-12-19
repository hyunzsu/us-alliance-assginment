import { atomWithStorage } from 'jotai/utils';
import type { User } from '../types';

export const userAtom = atomWithStorage<User | null>('user', null);
export const accessTokenAtom = atomWithStorage<string | null>('accessToken', null);
export const refreshTokenAtom = atomWithStorage<string | null>('refreshToken', null);
