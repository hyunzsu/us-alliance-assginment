import { Outlet } from 'react-router-dom';
import { css } from '@emotion/react';
import { colors } from './theme';
import { Header } from './@organisms';

const layoutStyles = css({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
});

const mainStyles = css({
  flex: 1,
  padding: '24px',
  backgroundColor: colors.grey000,
});

const containerStyles = css({
  maxWidth: '1200px',
  margin: '0 auto',
  width: '100%',
});

export default function Layout() {
  return (
    <div css={layoutStyles}>
      <Header />
      <main css={mainStyles}>
        <div css={containerStyles}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
