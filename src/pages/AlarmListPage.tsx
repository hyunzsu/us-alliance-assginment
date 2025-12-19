import { useState } from 'react';
import { css } from '@emotion/react';
import { colors } from '@/shared/ui/theme';
import { AlarmTable } from '@/features/alarm/list/ui';
import { useAlarmList } from '@/features/alarm/list/api';

const ITEMS_PER_PAGE = 10;

export default function AlarmListPage() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useAlarmList(page, ITEMS_PER_PAGE);

  const totalPages = data ? Math.ceil(data.total / ITEMS_PER_PAGE) : 0;

  return (
    <div css={pageStyles}>
      <div css={headerStyles}>
        <h1 css={titleStyles}>알림 관리</h1>
      </div>
      <AlarmTable
        notifications={data?.notifications || []}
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
