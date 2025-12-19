import { InputHTMLAttributes } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  overrideCss?: SerializedStyles;
}

export default function RadioButton({
  label,
  overrideCss,
  disabled,
  ...props
}: RadioButtonProps) {
  return (
    <label css={[containerStyles, disabled && disabledStyles, overrideCss]}>
      <input
        type="radio"
        css={inputStyles}
        disabled={disabled}
        {...props}
      />
      <span css={radioStyles} />
      {label && <span css={labelStyles}>{label}</span>}
    </label>
  );
}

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

  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(0)',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    transition: 'transform 0.2s',
  },

  'input:checked + &': {
    borderColor: colors.primary,
  },

  'input:checked + &::after': {
    transform: 'translate(-50%, -50%) scale(1)',
  },

  'input:focus + &': {
    boxShadow: `0 0 0 2px ${colors.primaryLight}`,
  },

  'label:hover &': {
    borderColor: colors.grey400,
  },

  'input:checked + label:hover &': {
    borderColor: colors.blueGreen80,
  },
});

const labelStyles = css({
  fontSize: '14px',
  color: colors.dark,
});
