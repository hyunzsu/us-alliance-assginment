import { useMutation } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { LoginSchema } from './schema/loginSchema';

const login = async (data: LoginSchema) => {
  const res = await defaultAxios.post('/auth/login', data);

  return res.data.data;
};

export const useLogin = () => {
  return useMutation({
    mutationKey: ['login'],
    mutationFn: (data: LoginSchema) => login(data),
  });
};
