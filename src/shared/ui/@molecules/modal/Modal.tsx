import { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  overrideCss?: SerializedStyles;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  overrideCss,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div css={overlayStyles} onClick={onClose}>
      <div
        css={[contentStyles, overrideCss]}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div css={headerStyles}>
            <h2 css={titleStyles}>{title}</h2>
            <button css={closeButtonStyles} onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
        <div css={bodyStyles}>{children}</div>
      </div>
    </div>,
    document.body
  );
}

const overlayStyles = css({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
});

const contentStyles = css({
  backgroundColor: colors.white,
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-lg)',
  maxWidth: '500px',
  width: '90%',
  maxHeight: '90vh',
  overflow: 'auto',
});

const headerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px 24px',
  borderBottom: `1px solid ${colors.grey200}`,
});

const titleStyles = css({
  fontSize: '18px',
  fontWeight: 600,
  color: colors.dark,
  margin: 0,
});

const closeButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: colors.grey500,
  transition: 'color 0.2s',

  '&:hover': {
    color: colors.blueGrey300,
  },
});

const bodyStyles = css({
  padding: '24px',
});
