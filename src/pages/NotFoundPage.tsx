import { css } from '@emotion/react';
import { colors } from '@/shared/ui/theme';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div css={pageStyles}>
      <h1 css={titleStyles}>404</h1>
      <p css={messageStyles}>Page not found</p>
      <Link to='/' css={linkStyles}>
        Go Home
      </Link>
    </div>
  );
}

const pageStyles = css({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: '16px',
  backgroundColor: colors.grey000,
});

const titleStyles = css({
  fontSize: '48px',
  fontWeight: 700,
  color: colors.grey400,
});

const messageStyles = css({
  fontSize: '16px',
  color: colors.grey500,
});

const linkStyles = css({
  marginTop: '16px',
  padding: '12px 24px',
  backgroundColor: colors.blueGreen70,
  color: colors.white,
  borderRadius: '12px',
  fontWeight: 500,
  transition: 'background-color 0.2s',
  '&:hover': {
    backgroundColor: colors.blueGreen80,
  },
});
