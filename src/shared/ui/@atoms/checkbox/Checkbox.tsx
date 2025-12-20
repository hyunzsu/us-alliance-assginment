import { InputHTMLAttributes, forwardRef } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  overrideCss?: SerializedStyles;
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ overrideCss, disabled, label, ...props }, ref) => {
    return (
      <label
        css={[containerStyles, disabled && disabledContainerStyles, overrideCss]}
      >
        <input
          ref={ref}
          type='checkbox'
          css={inputStyles}
          disabled={disabled}
          {...props}
        />
        <span css={checkboxStyles} />
        {label && <span css={labelStyles}>{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;

const containerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  cursor: 'pointer',
  userSelect: 'none',
});

const disabledContainerStyles = css({
  cursor: 'not-allowed',
  opacity: 0.5,
});

const inputStyles = css({
  position: 'absolute',
  opacity: 0,
  width: 0,
  height: 0,
});

const checkboxStyles = css({
  position: 'relative',
  width: '20px',
  height: '20px',
  border: `2px solid ${colors.grey300}`,
  borderRadius: '6px',
  backgroundColor: colors.white,
  transition: 'all 0.2s ease',

  'input:checked + &': {
    backgroundColor: colors.blueGreen80,
    borderColor: colors.blueGreen80,

    '&::after': {
      content: '""',
      position: 'absolute',
      left: '6px',
      top: '2px',
      width: '5px',
      height: '10px',
      border: `solid ${colors.white}`,
      borderWidth: '0 2px 2px 0',
      transform: 'rotate(45deg)',
    },
  },

  'input:hover:not(:disabled) + &': {
    borderColor: colors.blueGreen80,
  },

  'input:focus + &': {
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const labelStyles = css({
  marginLeft: '8px',
  fontSize: '14px',
  color: colors.dark,
});
