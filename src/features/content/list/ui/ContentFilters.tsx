import { css } from '@emotion/react';
import { useAtom, useSetAtom } from 'jotai';
import { Dropdown } from '@/shared/ui';
import { CATEGORY_OPTIONS } from '@/entities/content/types';
import {
  contentStatusFilterAtom,
  contentCategoryFilterAtom,
  contentPageAtom,
} from '../store';

const STATUS_OPTIONS = [
  { value: '', label: '전체 상태' },
  { value: 'public', label: '공개' },
  { value: 'private', label: '비공개' },
];

const CATEGORY_FILTER_OPTIONS = [
  { value: '', label: '전체 카테고리' },
  ...CATEGORY_OPTIONS,
];

export default function ContentFilters() {
  const [status, setStatus] = useAtom(contentStatusFilterAtom);
  const [category, setCategory] = useAtom(contentCategoryFilterAtom);
  const setPage = useSetAtom(contentPageAtom);

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <div css={filtersStyles}>
      <Dropdown
        options={STATUS_OPTIONS}
        value={status}
        onChange={handleStatusChange}
        size="medium"
        overrideCss={dropdownStyles}
      />
      <Dropdown
        options={CATEGORY_FILTER_OPTIONS}
        value={category}
        onChange={handleCategoryChange}
        size="medium"
        overrideCss={dropdownStyles}
      />
    </div>
  );
}

const filtersStyles = css({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '12px',
});

const dropdownStyles = css({
  width: '160px',
});
