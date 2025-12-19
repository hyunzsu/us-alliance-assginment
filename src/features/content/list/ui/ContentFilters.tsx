import { css } from '@emotion/react';
import { Dropdown } from '@/shared/ui';
import { CATEGORY_OPTIONS } from '@/entities/content/types';

interface ContentFiltersProps {
  status: string;
  category: string;
  onStatusChange: (status: string) => void;
  onCategoryChange: (category: string) => void;
}

const STATUS_OPTIONS = [
  { value: '', label: '전체 상태' },
  { value: 'public', label: '공개' },
  { value: 'private', label: '비공개' },
];

const CATEGORY_FILTER_OPTIONS = [
  { value: '', label: '전체 카테고리' },
  ...CATEGORY_OPTIONS,
];

export default function ContentFilters({
  status,
  category,
  onStatusChange,
  onCategoryChange,
}: ContentFiltersProps) {
  return (
    <div css={filtersStyles}>
      <Dropdown
        options={STATUS_OPTIONS}
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        size="medium"
        overrideCss={dropdownStyles}
      />
      <Dropdown
        options={CATEGORY_FILTER_OPTIONS}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        size="medium"
        overrideCss={dropdownStyles}
      />
    </div>
  );
}

const filtersStyles = css({
  display: 'flex',
  gap: '12px',
  marginBottom: '16px',
});

const dropdownStyles = css({
  width: '160px',
});
