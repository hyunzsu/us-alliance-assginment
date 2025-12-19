import { ButtonHTMLAttributes, ReactNode } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: string | ReactNode;
  variant?: 'solid' | 'outline' | 'text';
  importance?: 'primary' | 'secondary' | 'assistive';
  size?: 'small' | 'medium' | 'large';
  isBlock?: boolean;
  overrideCss?: SerializedStyles;
}

export default function Button({
  type = 'button',
  children,
  variant = 'solid',
  importance = 'primary',
  size = 'medium',
  isBlock = false,
  disabled,
  overrideCss,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      css={[
        baseStyles,
        sizeStyles[size],
        variantStyles[variant][importance],
        isBlock && blockStyles,
        disabled && disabledStyles,
        overrideCss,
      ]}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

const baseStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.2s',
  whiteSpace: 'nowrap',
  flexShrink: 0,
});

const sizeStyles = {
  small: css({
    height: '30px',
    padding: '8px 10px',
    fontSize: '12px',
    borderRadius: '4px',
  }),
  medium: css({
    height: '44px',
    padding: '12px 18px',
    fontSize: '16px',
    borderRadius: '12px',
  }),
  large: css({
    height: '48px',
    padding: '12px 20px',
    fontSize: '18px',
    borderRadius: '14px',
  }),
};

const variantStyles = {
  solid: {
    primary: css({
      backgroundColor: colors.blueGreen70,
      color: colors.white,
      border: 'none',
      '&:hover': { backgroundColor: colors.blueGreen80 },
      '&:active': { backgroundColor: colors.blueGreen90 },
    }),
    secondary: css({
      backgroundColor: colors.blueGreen10,
      color: colors.blueGreen90,
      border: `none`,
      '&:hover': { backgroundColor: colors.grey000 },
      '&:active': { backgroundColor: colors.grey100 },
    }),
    assistive: css({
      backgroundColor: colors.grey100,
      color: colors.blueGrey300,
      border: `1px solid ${colors.grey300}`,
      '&:hover': { backgroundColor: colors.grey000 },
      '&:active': { backgroundColor: colors.grey200 },
    }),
  },
  outline: {
    primary: css({
      backgroundColor: colors.white,
      color: colors.blueGreen70,
      border: `1px solid ${colors.blueGreen70}`,
      '&:hover': { backgroundColor: colors.blueGreen10 },
      '&:active': { backgroundColor: colors.blueGreen20 },
    }),
    secondary: css({
      backgroundColor: colors.white,
      color: colors.blueGreen90,
      border: `1px solid ${colors.grey500}`,
      '&:hover': { backgroundColor: colors.grey000 },
      '&:active': { backgroundColor: colors.grey200 },
    }),
    assistive: css({
      backgroundColor: colors.white,
      color: colors.grey500,
      border: `1px solid ${colors.grey500}`,
      '&:hover': { backgroundColor: colors.grey000 },
      '&:active': { backgroundColor: colors.grey100 },
    }),
  },
  text: {
    primary: css({
      backgroundColor: 'transparent',
      color: colors.blueGreen70,
      border: 'none',
      '&:hover': { color: colors.blueGreen80, backgroundColor: colors.blueGreen10 },
      '&:active': { color: colors.blueGreen90, backgroundColor: colors.blueGreen20 },
    }),
    secondary: css({
      backgroundColor: 'transparent',
      color: colors.grey500,
      border: 'none',
      '&:hover': { color: colors.blueGrey300, backgroundColor: colors.grey100 },
      '&:active': { color: colors.blueGrey300, backgroundColor: colors.grey200 },
    }),
    assistive: css({
      backgroundColor: 'transparent',
      color: colors.grey400,
      border: 'none',
      '&:hover': { color: colors.grey500, backgroundColor: colors.white },
      '&:active': { color: colors.blueGrey300, backgroundColor: colors.grey200 },
    }),
  },
};

const disabledStyles = css({
  opacity: 0.4,
  cursor: 'not-allowed',
  pointerEvents: 'none',
});

const blockStyles = css({
  display: 'flex',
  width: '100%',
});
