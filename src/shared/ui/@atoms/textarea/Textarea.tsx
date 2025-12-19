import { TextareaHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  overrideCss?: SerializedStyles;
  isError?: boolean;
  label?: string;
  errorMessage?: string;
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
      maxLength,
      currentLength,
      disabled,
      rows = 4,
      ...props
    },
    ref
  ) => {
    return (
      <div css={wrapperStyles}>
        {label && <label css={labelStyles}>{label}</label>}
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
        {(isError && errorMessage) || (maxLength !== undefined && currentLength !== undefined) ? (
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

const textareaStyles = css({
  width: '100%',
  padding: '12px',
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
    borderColor: colors.primary,
    boxShadow: `0 0 0 2px ${colors.primaryLight}`,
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
