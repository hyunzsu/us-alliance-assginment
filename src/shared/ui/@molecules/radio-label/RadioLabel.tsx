import { InputHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface RadioLabelProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  subLabel?: string;
  overrideCss?: SerializedStyles;
}

const RadioLabel = forwardRef<HTMLInputElement, RadioLabelProps>(
  ({ label, subLabel, overrideCss, disabled, ...props }, ref) => {
    return (
      <label
        css={[containerStyles, disabled && disabledStyles, overrideCss]}
      >
        <input
          ref={ref}
          type='radio'
          css={inputStyles}
          disabled={disabled}
          {...props}
        />
        <span css={radioStyles} />
        <div css={labelContainerStyles}>
          <span css={labelStyles}>{label}</span>
          {subLabel && <span css={subLabelStyles}>{subLabel}</span>}
        </div>
      </label>
    );
  }
);

RadioLabel.displayName = 'RadioLabel';

export default RadioLabel;

const containerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  userSelect: 'none',
});

const disabledStyles = css({
  cursor: 'not-allowed',
  opacity: 0.5,
});

const inputStyles = css({
  position: 'absolute',
  opacity: 0,
  width: 0,
  height: 0,
});

const radioStyles = css({
  position: 'relative',
  width: '18px',
  height: '18px',
  borderRadius: '50%',
  border: `2px solid ${colors.grey300}`,
  backgroundColor: colors.white,
  transition: 'all 0.2s',
  flexShrink: 0,

  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(0)',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: colors.blueGreen80,
    transition: 'transform 0.2s',
  },

  'input:checked + &': {
    borderColor: colors.blueGreen80,
  },

  'input:checked + &::after': {
    transform: 'translate(-50%, -50%) scale(1)',
  },

  'input:hover:not(:disabled) + &': {
    borderColor: colors.blueGreen80,
  },

  'input:focus + &': {
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const labelContainerStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
});

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  color: colors.blueGrey300,
});

const subLabelStyles = css({
  fontSize: '12px',
  color: colors.grey500,
});
