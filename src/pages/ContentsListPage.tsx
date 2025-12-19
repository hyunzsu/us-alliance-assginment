import { useState } from 'react';
import { css } from '@emotion/react';
import { colors } from '@/shared/ui/theme';
import { ContentFilters, ContentTable } from '@/features/content/list/ui';
import { useContentList } from '@/features/content/list/api';

const ITEMS_PER_PAGE = 10;

export default function ContentsListPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');

  const { data, isLoading } = useContentList(page, ITEMS_PER_PAGE, status || undefined, category || undefined);

  const totalPages = data ? Math.ceil(data.total / ITEMS_PER_PAGE) : 0;

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    setPage(1);
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setPage(1);
  };

  return (
    <div css={pageStyles}>
      <div css={headerStyles}>
        <h1 css={titleStyles}>콘텐츠 관리</h1>
      </div>
      <ContentFilters
        status={status}
        category={category}
        onStatusChange={handleStatusChange}
        onCategoryChange={handleCategoryChange}
      />
      <ContentTable
        contents={data?.contents || []}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        isLoading={isLoading}
      />
    </div>
  );
}

const pageStyles = css({
  width: '100%',
});

const headerStyles = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
});

const titleStyles = css({
  fontSize: '20px',
  fontWeight: 600,
  color: colors.dark,
});
