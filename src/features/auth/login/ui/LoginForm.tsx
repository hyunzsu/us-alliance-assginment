import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { css } from '@emotion/react';
import { Button, Input } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { useAuth } from '@/entities/user/hooks';
import { useLogin } from '../api';
import { LoginSchema, loginSchema } from '../api/schema/loginSchema';

export default function LoginForm() {
  const { mutate: login } = useLogin();
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const handleLogin = async (data: LoginSchema) =>
    login(data, {
      onSuccess: (data) => {
        setAuth(data);
        navigate('/contents');
      },
      onError: (error) => {
        console.error('Login failed:', error);
      },
    });

  return (
    <form css={formStyles} onSubmit={handleSubmit(handleLogin)}>
      {/* Email */}
      <div css={fieldStyles}>
        <Input
          {...register('email')}
          type='email'
          placeholder='이메일을 입력해주세요'
          label='이메일'
          isError={!!errors.email}
          errorMessage={errors.email?.message}
        />
      </div>

      {/* Password */}
      <div css={fieldStyles}>
        <Input
          {...register('password')}
          type='password'
          placeholder='비밀번호를 입력해주세요'
          label='비밀번호'
          isError={!!errors.password}
          errorMessage={errors.password?.message}
        />
      </div>

      {/* Submit */}
      <Button type='submit' isBlock size='large' disabled={!isValid}>
        로그인
      </Button>

      <p css={linkStyles}>
        계정이 없으신가요?{' '}
        <Link to='/signup' css={linkAnchorStyles}>
          회원가입
        </Link>
      </p>
    </form>
  );
}

const formStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
});

const fieldStyles = css({
  display: 'flex',
  flexDirection: 'column',
});

const linkStyles = css({
  fontSize: '14px',
  color: colors.blueGrey300,
  textAlign: 'center',
  margin: 0,
});

const linkAnchorStyles = css({
  color: colors.blueGreen70,
  fontWeight: 500,
  marginLeft: '4px',
  '&:hover': {
    textDecoration: 'underline',
  },
});
