import { useMutation } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { SignupSchema } from './schema/signupSchema';

const signup = async (data: SignupSchema) => {
  const res = await defaultAxios.post('/auth/register', data);

  return res.data;
};

export const useSignup = () =>
  useMutation({
    mutationKey: ['signup'],
    mutationFn: (data: SignupSchema) => signup(data),
  });
