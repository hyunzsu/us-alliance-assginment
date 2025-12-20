import { useState, useRef, useEffect, useCallback } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  overrideCss?: SerializedStyles;
  size?: 'medium' | 'large';
  options: DropdownOption[];
  placeholder?: string;
  isError?: boolean;
  label?: string;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
}

export default function Dropdown({
  overrideCss,
  size = 'large',
  options,
  placeholder = '선택해주세요',
  isError = false,
  label,
  disabled,
  value,
  onChange,
  name,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = useCallback(() => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  }, [disabled]);

  const handleSelect = useCallback(
    (optionValue: string) => {
      onChange?.(optionValue);
      setIsOpen(false);
    },
    [onChange]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleToggle();
      }
    },
    [handleToggle]
  );

  return (
    <div css={[wrapperStyles, overrideCss]} ref={dropdownRef}>
      {label && <label css={labelStyles}>{label}</label>}
      <div css={selectWrapperStyles}>
        {/* Hidden input for form compatibility */}
        <input type="hidden" name={name} value={value || ''} />

        {/* Trigger Button */}
        <button
          type="button"
          css={[
            triggerStyles,
            sizeStyles[size],
            isError && errorStyles,
            disabled && disabledStyles,
            isOpen && openStyles,
          ]}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span css={[triggerTextStyles, !selectedOption && placeholderStyles]}>
            {selectedOption?.label || placeholder}
          </span>
          <span css={[arrowStyles, isOpen && arrowOpenStyles]}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1.5L6 6.5L11 1.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <ul css={menuStyles} role="listbox">
            {options.map((option) => (
              <li
                key={option.value}
                css={[optionStyles, option.value === value && selectedOptionStyles]}
                onClick={() => handleSelect(option.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(option.value);
                  }
                }}
                role="option"
                aria-selected={option.value === value}
                tabIndex={0}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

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

const selectWrapperStyles = css({
  position: 'relative',
  width: '100%',
});

const triggerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: '8px',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  textAlign: 'left',

  '&:hover': {
    borderColor: colors.grey400,
  },

  '&:focus': {
    outline: 'none',
    borderColor: colors.blueGreen70,
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const openStyles = css({
  borderColor: colors.blueGreen70,
  boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
});

const sizeStyles: Record<NonNullable<DropdownProps['size']>, SerializedStyles> = {
  medium: css({
    height: '40px',
  }),
  large: css({
    height: '48px',
  }),
};

const triggerTextStyles = css({
  flex: 1,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

const placeholderStyles = css({
  color: colors.grey400,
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

const arrowStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: colors.grey500,
  transition: 'transform 0.2s ease',
  flexShrink: 0,
});

const arrowOpenStyles = css({
  transform: 'rotate(180deg)',
});

const menuStyles = css({
  position: 'absolute',
  top: 'calc(100% + 4px)',
  left: 0,
  right: 0,
  maxHeight: '240px',
  overflowY: 'auto',
  backgroundColor: colors.white,
  border: `1px solid ${colors.grey200}`,
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  zIndex: 100,
  padding: '4px 0',
  margin: 0,
  listStyle: 'none',
});

const optionStyles = css({
  padding: '10px 12px',
  fontSize: '14px',
  color: colors.blueGrey300,
  cursor: 'pointer',
  transition: 'background-color 0.15s ease',

  '&:hover': {
    backgroundColor: colors.blueGreen10,
  },

  '&:focus': {
    outline: 'none',
    backgroundColor: colors.blueGreen10,
  },
});

const selectedOptionStyles = css({
  backgroundColor: colors.blueGreen10,
  color: colors.blueGreen90,
  fontWeight: 500,
});
