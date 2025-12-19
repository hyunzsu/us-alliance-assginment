import { InputHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';
import { useValueChange } from '@/shared/hooks';

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  overrideCss?: SerializedStyles;
  size?: 'medium' | 'large';
  isError?: boolean;
  label?: string;
  errorMessage?: string;
  /** 글자수 카운터 표시 (maxLength 필요) */
  showCounter?: boolean;
  maxLength?: number;
  currentLength?: number;
  /** 리셋 함수 (react-hook-form handleValueReset) */
  onReset?: () => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      overrideCss,
      size = 'large',
      isError = false,
      label,
      errorMessage,
      showCounter = false,
      maxLength,
      currentLength,
      onReset,
      disabled,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const safeValue = value !== undefined && value !== null ? String(value) : '';

    const { internalValue, handleReset, handleChange } = useValueChange(
      safeValue,
      onChange,
      onReset
    );

    // 카운터 표시 여부: showCounter가 true이고 maxLength, currentLength가 있을 때
    const displayCounter = showCounter && maxLength !== undefined && currentLength !== undefined;
    // X 버튼 표시 여부: 카운터가 없고, 값이 있고, disabled가 아닐 때
    const displayResetButton = !displayCounter && !!internalValue && !disabled;

    return (
      <div css={wrapperStyles}>
        {label && <label css={labelStyles}>{label}</label>}
        <div
          css={[
            containerStyles(displayResetButton, disabled),
            sizeStyles[size],
            isError && errorStyles,
            overrideCss,
          ]}
        >
          <input
            ref={ref}
            {...props}
            css={inputStyles}
            value={internalValue}
            onChange={handleChange}
            disabled={disabled}
            maxLength={maxLength}
          />
          {/* 카운터 또는 X 버튼 (둘 중 하나만 표시) */}
          {displayCounter && (
            <span css={counterStyles}>
              {currentLength}/{maxLength}
            </span>
          )}
          {displayResetButton && (
            <button
              type="button"
              css={resetButtonStyles}
              onClick={handleReset}
              tabIndex={-1}
            >
              <ClearIcon />
            </button>
          )}
        </div>
        {isError && errorMessage && (
          <span css={errorTextStyles}>{errorMessage}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

function ClearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="10" fill={colors.grey400} />
      <path
        d="M13 7L7 13M7 7L13 13"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

const containerStyles = (hasValue: boolean, disabled?: boolean) =>
  css({
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    padding: '0 12px',
    border: `1px solid ${colors.grey300}`,
    borderRadius: '12px',
    backgroundColor: disabled ? colors.grey100 : colors.white,
    color: disabled ? colors.grey400 : colors.dark,
    fontSize: '14px',
    transition: 'all 0.2s ease',
    cursor: disabled ? 'not-allowed' : 'auto',

    ...(!disabled && {
      '&:hover': {
        borderColor: colors.grey400,
      },

      '&:focus-within': {
        borderColor: colors.blueGreen70,
        boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
      },
    }),

    // 기본 상태: 리셋 버튼 숨김
    '& button[type="button"]': {
      display: 'none',
    },

    // 값이 있고 hover 또는 focus 상태일 때만 리셋 버튼 표시
    ...(hasValue &&
      !disabled && {
        '&:hover button[type="button"], &:focus-within button[type="button"]': {
          display: 'flex',
        },
      }),
  });

const sizeStyles: Record<NonNullable<InputProps['size']>, SerializedStyles> = {
  medium: css({
    height: '40px',
  }),
  large: css({
    height: '48px',
  }),
};

const inputStyles = css({
  flex: 1,
  width: '100%',
  background: 'transparent',
  border: 'none',
  outline: 'none',
  padding: 0,
  margin: 0,
  color: 'inherit',
  fontSize: 'inherit',

  '&::placeholder': {
    color: colors.grey500,
  },

  '&:disabled': {
    cursor: 'inherit',
  },
});

const errorStyles = css({
  borderColor: colors.red100,
  '&:focus-within': {
    borderColor: colors.red100,
    boxShadow: `0 0 0 2px rgba(237, 55, 56, 0.1)`,
  },
});

const resetButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  backgroundColor: 'transparent',
  border: 'none',
  cursor: 'pointer',
  flexShrink: 0,
  transition: 'opacity 0.2s',

  '&:hover': {
    opacity: 0.7,
  },
});

const counterStyles = css({
  fontSize: '12px',
  color: colors.grey500,
  flexShrink: 0,
});

const errorTextStyles = css({
  fontSize: '12px',
  color: colors.red100,
});
