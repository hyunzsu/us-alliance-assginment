import { InputHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface CheckboxLabelProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  overrideCss?: SerializedStyles;
}

const CheckboxLabel = forwardRef<HTMLInputElement, CheckboxLabelProps>(
  ({ label, overrideCss, disabled, ...props }, ref) => {
    return (
      <label css={[containerStyles, disabled && disabledStyles, overrideCss]}>
        <input
          ref={ref}
          type='checkbox'
          css={inputStyles}
          disabled={disabled}
          {...props}
        />
        <span css={checkboxStyles} />
        <span css={labelStyles}>{label}</span>
      </label>
    );
  }
);

CheckboxLabel.displayName = 'CheckboxLabel';

export default CheckboxLabel;

const containerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  padding: '8px',
  backgroundColor: colors.white,
  border: `1px solid ${colors.grey200}`,
  borderRadius: '12px',
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'all 0.2s ease',

  '&:hover': {
    backgroundColor: colors.blueGreen10,
  },

  '&:has(input:checked)': {
    backgroundColor: colors.blueGreen10,
    borderColor: colors.blueGreen80,
  },
});

const disabledStyles = css({
  cursor: 'not-allowed',
  opacity: 0.5,

  '&:hover': {
    backgroundColor: colors.white,
  },
});

const inputStyles = css({
  position: 'absolute',
  opacity: 0,
  width: 0,
  height: 0,
});

const checkboxStyles = css({
  position: 'relative',
  width: '16px',
  height: '16px',
  border: `1.5px solid ${colors.grey400}`,
  borderRadius: '3px',
  backgroundColor: colors.white,
  transition: 'all 0.2s ease',
  flexShrink: 0,

  'input:checked + &': {
    backgroundColor: colors.blueGreen80,
    borderColor: colors.white,

    '&::after': {
      content: '""',
      position: 'absolute',
      left: '4px',
      top: '2px',
      width: '4px',
      height: '8px',
      border: `solid ${colors.white}`,
      borderWidth: '0 2px 2px 0',
      transform: 'rotate(45deg)',
    },
  },
});

const labelStyles = css({
  fontSize: '12px',
  fontWeight: 700,
  color: colors.blueGrey300,
  transition: 'color 0.2s ease',

  'input:checked ~ &': {
    color: colors.blueGreen80,
  },
});
