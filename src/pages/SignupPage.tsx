import { css } from '@emotion/react';
import { colors } from '@/shared/ui/theme';
import { SignupForm } from '@/features/auth/signup/ui';

export default function SignupPage() {
  return (
    <div css={pageStyles}>
      <div css={containerStyles}>
        <h1 css={titleStyles}>US Alliance</h1>
        <SignupForm />
      </div>
    </div>
  );
}

const pageStyles = css({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors.white,
});

const containerStyles = css({
  width: '100%',
  maxWidth: '400px',
  padding: '40px',
  backgroundColor: colors.white,
  borderRadius: '8px',
  boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)',
});

const titleStyles = css({
  fontSize: '32px',
  fontWeight: 700,
  textAlign: 'center',
  marginBottom: '60px',
  color: colors.dark,
});
