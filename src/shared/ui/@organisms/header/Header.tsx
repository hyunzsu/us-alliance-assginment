import { Link, useLocation } from 'react-router-dom';
import { css, SerializedStyles } from '@emotion/react';
import { Button } from '../../@atoms';
import { colors } from '../../theme';
import { useModal } from '@/shared/hooks';
import { NewPostModal } from '@/features/content/create/ui';

export interface HeaderProps {
  overrideCss?: SerializedStyles;
}

const navItems = [
  { path: '/contents', label: '콘텐츠' },
  { path: '/alarm', label: '알람' },
];

export default function Header({ overrideCss }: HeaderProps) {
  const { isModalOpen, handleModalOpen, handleModalClose } = useModal();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <header css={[headerStyles, overrideCss]}>
      <div css={containerStyles}>
        <div css={leftStyles}>
          <Link to='/' css={logoStyles}>
            US Alliance
          </Link>
          <nav css={navStyles}>
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} css={navLinkStyles}>
                <Button
                  variant='text'
                  importance='assistive'
                  overrideCss={
                    isActive(item.path) ? activeNavItemStyles : undefined
                  }
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
        <Button importance='primary' onClick={handleModalOpen}>
          + 새 글쓰기
        </Button>
      </div>
      <NewPostModal isOpen={isModalOpen} onClose={handleModalClose} />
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
  height: '70px',
});

const leftStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '40px',
});

const logoStyles = css({
  fontSize: '18px',
  fontWeight: 700,
  color: colors.blueGreen70,
  textDecoration: 'none',
});

const navStyles = css({
  display: 'flex',
  gap: '8px',
});

const navLinkStyles = css({
  textDecoration: 'none',
});

const activeNavItemStyles = css({
  backgroundColor: colors.grey200,
  color: colors.blueGrey300,

  '&:hover': {
    backgroundColor: colors.grey200,
    color: colors.blueGrey300,
  },
});
