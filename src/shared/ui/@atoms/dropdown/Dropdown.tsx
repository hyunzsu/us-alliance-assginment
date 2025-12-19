import { SelectHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  overrideCss?: SerializedStyles;
  size?: 'medium' | 'large';
  options: DropdownOption[];
  placeholder?: string;
  isError?: boolean;
  label?: string;
}

const Dropdown = forwardRef<HTMLSelectElement, DropdownProps>(
  (
    {
      overrideCss,
      size = 'large',
      options,
      placeholder = '선택해주세요',
      isError = false,
      label,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <div css={wrapperStyles}>
        {label && <label css={labelStyles}>{label}</label>}
        <div css={selectWrapperStyles}>
          <select
            ref={ref}
            {...props}
            css={[
              selectStyles,
              sizeStyles[size],
              isError && errorStyles,
              disabled && disabledStyles,
              overrideCss,
            ]}
            disabled={disabled}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span css={arrowStyles}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1.5L6 6.5L11 1.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    );
  }
);

Dropdown.displayName = 'Dropdown';

export default Dropdown;

const wrapperStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  width: '100%',
});

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  color: colors.blueGrey300,
});

const selectWrapperStyles = css({
  position: 'relative',
  width: '100%',
});

const selectStyles = css({
  width: '100%',
  padding: '0 36px 0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-md)',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',
  cursor: 'pointer',
  appearance: 'none',
  transition: 'all 0.2s ease',

  '&:hover': {
    borderColor: colors.grey400,
  },

  '&:focus': {
    outline: 'none',
    borderColor: colors.primary,
    boxShadow: `0 0 0 2px ${colors.primaryLight}`,
  },
});

const sizeStyles: Record<NonNullable<DropdownProps['size']>, SerializedStyles> = {
  medium: css({
    height: '40px',
  }),
  large: css({
    height: '48px',
  }),
};

const errorStyles = css({
  borderColor: colors.red100,
  '&:focus': {
    borderColor: colors.red100,
    boxShadow: `0 0 0 2px rgba(237, 55, 56, 0.1)`,
  },
});

const disabledStyles = css({
  backgroundColor: colors.grey100,
  color: colors.grey400,
  cursor: 'not-allowed',
});

const arrowStyles = css({
  position: 'absolute',
  right: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  pointerEvents: 'none',
  color: colors.grey500,
});
