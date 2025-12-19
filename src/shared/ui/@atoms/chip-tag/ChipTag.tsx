import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface ChipTagProps {
  label: string;
  onRemove?: () => void;
  isSelected?: boolean;
  onClick?: () => void;
  overrideCss?: SerializedStyles;
}

export default function ChipTag({
  label,
  onRemove,
  isSelected = false,
  onClick,
  overrideCss,
}: ChipTagProps) {
  const isClickable = !!onClick;

  return (
    <span
      css={[
        chipStyles,
        isClickable && clickableStyles,
        isSelected && selectedStyles,
        overrideCss,
      ]}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {label}
      {onRemove && (
        <button type="button" css={removeButtonStyles} onClick={onRemove}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M9 3L3 9M3 3L9 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

const chipStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  padding: '6px 12px',
  backgroundColor: colors.grey100,
  color: colors.blueGrey300,
  border: `1px solid ${colors.grey200}`,
  borderRadius: '16px',
  fontSize: '13px',
  fontWeight: 500,
  transition: 'all 0.2s',
});

const clickableStyles = css({
  cursor: 'pointer',

  '&:hover': {
    backgroundColor: colors.grey200,
    borderColor: colors.grey300,
  },
});

const selectedStyles = css({
  backgroundColor: colors.primaryLight,
  color: colors.primary,
  borderColor: colors.primary,

  '&:hover': {
    backgroundColor: colors.blueGreen20,
  },
});

const removeButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: colors.primary,
  transition: 'color 0.2s',

  '&:hover': {
    color: colors.blueGreen80,
  },
});
