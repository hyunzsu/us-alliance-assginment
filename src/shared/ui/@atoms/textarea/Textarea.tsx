import { TextareaHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  overrideCss?: SerializedStyles;
  isError?: boolean;
  label?: string;
  errorMessage?: string;
  showCounter?: boolean;
  maxLength?: number;
  currentLength?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      overrideCss,
      isError = false,
      label,
      errorMessage,
      showCounter = false,
      maxLength,
      currentLength,
      disabled,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const displayCounter = showCounter && maxLength !== undefined && currentLength !== undefined;

    return (
      <div css={wrapperStyles}>
        {label && <label css={labelStyles}>{label}</label>}
        <div css={containerStyles}>
          <textarea
            ref={ref}
            {...props}
            css={[
              textareaStyles,
              isError && errorStyles,
              disabled && disabledStyles,
              overrideCss,
            ]}
            disabled={disabled}
            maxLength={maxLength}
            rows={rows}
          />
          {displayCounter && (
            <span css={counterStyles}>
              {currentLength}/{maxLength}
            </span>
          )}
        </div>
        {isError && errorMessage && (
          <span css={errorTextStyles}>{errorMessage}</span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;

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

const containerStyles = css({
  position: 'relative',
  width: '100%',
});

const textareaStyles = css({
  width: '100%',
  padding: '12px',
  paddingBottom: '32px', // 카운터 공간 확보
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-md)',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',
  lineHeight: 1.5,
  resize: 'vertical',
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

const counterStyles = css({
  position: 'absolute',
  right: '12px',
  bottom: '12px',
  fontSize: '12px',
  color: colors.grey500,
  pointerEvents: 'none',
});

const errorTextStyles = css({
  fontSize: '12px',
  color: colors.red100,
});
