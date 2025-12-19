import { Link, useLocation, useNavigate } from 'react-router-dom';
import { css, SerializedStyles } from '@emotion/react';
import { Button } from '../../@atoms';
import { colors } from '../../theme';

export interface HeaderProps {
  overrideCss?: SerializedStyles;
}

const navItems = [
  { path: '/contents', label: '콘텐츠' },
  { path: '/alarm', label: '알림' },
];

export default function Header({ overrideCss }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname.startsWith(path);

  const handleNewPost = () => {
    navigate('/contents/write');
  };

  return (
    <header css={[headerStyles, overrideCss]}>
      <div css={containerStyles}>
        <div css={leftStyles}>
          <Link to="/" css={logoStyles}>
            US Alliance
          </Link>
          <nav css={navStyles}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                css={[navItemStyles, isActive(item.path) && activeNavItemStyles]}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <Button size="small" onClick={handleNewPost}>
          새글쓰기
        </Button>
      </div>
    </header>
  );
}

const headerStyles = css({
  backgroundColor: colors.white,
  borderBottom: `1px solid ${colors.grey200}`,
  position: 'sticky',
  top: 0,
  zIndex: 100,
});

const containerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 24px',
  height: '60px',
});

const leftStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '40px',
});

const logoStyles = css({
  fontSize: '18px',
  fontWeight: 700,
  color: colors.primary,
  textDecoration: 'none',
});

const navStyles = css({
  display: 'flex',
  gap: '8px',
});

const navItemStyles = css({
  padding: '8px 16px',
  fontSize: '14px',
  fontWeight: 500,
  color: colors.grey500,
  textDecoration: 'none',
  borderRadius: 'var(--radius-md)',
  transition: 'all 0.2s',

  '&:hover': {
    backgroundColor: colors.grey000,
    color: colors.dark,
  },
});

const activeNavItemStyles = css({
  backgroundColor: colors.primaryLight,
  color: colors.primary,

  '&:hover': {
    backgroundColor: colors.blueGreen20,
    color: colors.primary,
  },
});
