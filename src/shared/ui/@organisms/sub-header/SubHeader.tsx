import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface SubHeaderProps {
  title: string;
  showBackButton?: boolean;
  actions?: ReactNode;
  overrideCss?: SerializedStyles;
}

export default function SubHeader({
  title,
  showBackButton = true,
  actions,
  overrideCss,
}: SubHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div css={[containerStyles, overrideCss]}>
      <div css={leftStyles}>
        {showBackButton && (
          <button css={backButtonStyles} onClick={handleBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
        <h1 css={titleStyles}>{title}</h1>
      </div>
      {actions && <div css={actionsStyles}>{actions}</div>}
    </div>
  );
}

const containerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px 0',
  marginBottom: '24px',
  borderBottom: `1px solid ${colors.grey200}`,
});

const leftStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
});

const backButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  padding: 0,
  background: 'none',
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  color: colors.grey500,
  transition: 'all 0.2s',

  '&:hover': {
    backgroundColor: colors.grey100,
    borderColor: colors.grey400,
  },
});

const titleStyles = css({
  fontSize: '20px',
  fontWeight: 600,
  color: colors.dark,
  margin: 0,
});

const actionsStyles = css({
  display: 'flex',
  gap: '8px',
});
