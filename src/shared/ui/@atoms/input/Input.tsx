import { InputHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  overrideCss?: SerializedStyles;
  size?: 'medium' | 'large';
  isError?: boolean;
  label?: string;
  errorMessage?: string;
  maxLength?: number;
  currentLength?: number;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      overrideCss,
      size = 'large',
      isError = false,
      label,
      errorMessage,
      maxLength,
      currentLength,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <div css={wrapperStyles}>
        {label && <label css={labelStyles}>{label}</label>}
        <input
          ref={ref}
          {...props}
          css={[
            inputStyles,
            sizeStyles[size],
            isError && errorStyles,
            disabled && disabledStyles,
            overrideCss,
          ]}
          disabled={disabled}
          maxLength={maxLength}
        />
        {(isError && errorMessage) ||
        (maxLength !== undefined && currentLength !== undefined) ? (
          <div css={bottomRowStyles}>
            {isError && errorMessage && (
              <span css={errorTextStyles}>{errorMessage}</span>
            )}
            {maxLength !== undefined && currentLength !== undefined && (
              <span css={counterStyles}>
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

const wrapperStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  width: '100%',
});

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  color: colors.blueGrey300,
});

const inputStyles = css({
  width: '100%',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: '12px',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',
  transition: 'all 0.2s ease',

  '&::placeholder': {
    color: colors.grey500,
  },

  '&:hover': {
    borderColor: colors.grey400,
  },

  '&:focus': {
    borderColor: colors.blueGreen70,
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const sizeStyles: Record<NonNullable<InputProps['size']>, SerializedStyles> = {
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

const bottomRowStyles = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

const errorTextStyles = css({
  fontSize: '12px',
  color: colors.red100,
});

const counterStyles = css({
  fontSize: '12px',
  color: colors.grey500,
  marginLeft: 'auto',
});
