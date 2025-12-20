import { css, Global } from '@emotion/react';
import reset from 'emotion-reset';
import { colors } from './colors';

const globalStyles = css({
  '@font-face': [
    {
      fontFamily: 'Pretendard Variable',
      fontStyle: 'normal',
      fontDisplay: 'swap',
      src: `url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css')`,
    },
  ],

  ':root': {
    // Primary colors
    '--color-primary': colors.blueGreen70,
    '--color-primary-hover': colors.blueGreen80,
    '--color-primary-active': colors.blueGreen90,
    '--color-primary-light': colors.blueGreen20,
    '--color-primary-light-hover': colors.blueGreen20,

    // Error
    '--color-error': colors.red100,

    // Text
    '--color-text-primary': colors.dark,
    '--color-text-secondary': colors.blueGrey300,
    '--color-text-tertiary': colors.grey500,
    '--color-text-disabled': colors.grey400,

    // Background
    '--color-bg-primary': colors.white,
    '--color-bg-secondary': colors.grey000,
    '--color-bg-tertiary': colors.grey100,

    // Border
    '--color-border-light': colors.grey200,
    '--color-border-default': colors.grey300,
    '--color-border-dark': colors.grey400,

    // Raw colors
    '--color-white': colors.white,
    '--color-black': colors.black,
    '--color-dark': colors.dark,

    // Font
    '--font-family': "'Pretendard Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",

    // Radius
    '--radius-sm': '4px',
    '--radius-md': '8px',
    '--radius-lg': '12px',

    // Shadow
    '--shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
    '--shadow-md': '0 4px 6px rgba(0, 0, 0, 0.1)',
    '--shadow-lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
  },

  '*, *::before, *::after': {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
  },

  body: {
    fontFamily: 'var(--font-family)',
    fontSize: '14px',
    lineHeight: 1.5,
    color: colors.dark,
    backgroundColor: colors.grey000,
  },

  'button, input, select, textarea': {
    fontFamily: 'inherit',
    fontSize: 'inherit',
  },

  button: {
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    padding: 0,
    '&:disabled': {
      cursor: 'not-allowed',
    },
  },

  input: {
    outline: 'none',
    border: 'none',
    '&::placeholder': {
      color: colors.grey500,
    },
  },

  textarea: {
    outline: 'none',
    border: 'none',
    resize: 'none',
    '&::placeholder': {
      color: colors.grey500,
    },
  },

  a: {
    color: 'inherit',
    textDecoration: 'none',
  },

  ul: {
    listStyle: 'none',
  },
});

export default function GlobalStyles() {
  return (
    <>
      <Global styles={reset} />
      <Global styles={globalStyles} />
    </>
  );
}
