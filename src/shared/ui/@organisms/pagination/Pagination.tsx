import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  overrideCss?: SerializedStyles;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  overrideCss,
}: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div css={[containerStyles, overrideCss]}>
      <button
        css={[arrowButtonStyles, currentPage === 1 && disabledStyles]}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M10 12L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {getPageNumbers().map((page, index) => (
        <button
          key={index}
          css={[
            pageButtonStyles,
            page === currentPage && activePageStyles,
            page === '...' && ellipsisStyles,
          ]}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          disabled={page === '...'}
        >
          {page}
        </button>
      ))}

      <button
        css={[arrowButtonStyles, currentPage === totalPages && disabledStyles]}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M6 12L10 8L6 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

const containerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  marginTop: '24px',
});

const arrowButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  padding: 0,
  background: 'none',
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  color: colors.grey500,
  transition: 'all 0.2s',

  '&:hover:not(:disabled)': {
    backgroundColor: colors.grey000,
    borderColor: colors.grey400,
  },
});

const pageButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '32px',
  height: '32px',
  padding: '0 8px',
  background: 'none',
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  fontSize: '14px',
  color: colors.grey500,
  transition: 'all 0.2s',

  '&:hover:not(:disabled)': {
    backgroundColor: colors.grey100,
  },
});

const activePageStyles = css({
  backgroundColor: colors.blueGreen70,
  color: colors.white,

  '&:hover:not(:disabled)': {
    backgroundColor: colors.blueGreen80,
  },
});

const ellipsisStyles = css({
  cursor: 'default',

  '&:hover': {
    backgroundColor: 'transparent',
  },
});

const disabledStyles = css({
  opacity: 0.5,
  cursor: 'not-allowed',
});
