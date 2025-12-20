import { useNavigate } from 'react-router-dom';
import { css } from '@emotion/react';
import { useAtom, useAtomValue } from 'jotai';
import { Table, StatusBadge, Button, Pagination } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { formatDateForList } from '@/shared/utils';
import type { TableColumn } from '@/shared/ui/@molecules/table/Table';
import type { Content } from '@/entities/content/types';
import type { BadgeStatus } from '@/shared/ui/@atoms/status-badge/StatusBadge';
import { useContentList } from '../api';
import { contentPageAtom, contentItemsAtom } from '../store';

const mapStatusToBadge = (content: Content): BadgeStatus => {
  // 예약 발행
  if (content.publish_status === 'scheduled') return 'scheduled';
  // 비공개는 publish_status와 관계없이 비공개 표시
  if (content.status === 'private') return 'private';
  // 공개 상태이면서 발행됨
  if (content.publish_status === 'published') return 'public';
  // 그 외(draft)는 임시저장
  return 'draft';
};

export default function ContentTable() {
  const navigate = useNavigate();
  const { data, isLoading } = useContentList();
  const [currentPage, setCurrentPage] = useAtom(contentPageAtom);
  const itemsPerPage = useAtomValue(contentItemsAtom);

  const totalPages = data ? Math.ceil(data.total / itemsPerPage) : 0;

  const handleRowClick = (content: Content) => {
    navigate(`/contents/${content.id}/edit`);
  };

  const handlePushNotification = (e: React.MouseEvent, contentId: string) => {
    e.stopPropagation();
    navigate(`/alarm/write?contentId=${contentId}`);
  };

  const columns: TableColumn<Content>[] = [
    {
      key: 'id',
      header: '번호',
      width: '80px',
      render: (_, index) => (currentPage - 1) * itemsPerPage + index + 1,
    },
    {
      key: 'title',
      header: '제목',
      render: (content) => (
        <div css={titleCellStyles}>
          <span css={titleTextStyles}>{content.title}</span>
          <Button
            size="small"
            variant="outline"
            onClick={(e) => handlePushNotification(e, content.id)}
            overrideCss={pushButtonStyles}
          >
            푸시알림 발송
          </Button>
        </div>
      ),
    },
    {
      key: 'published_at',
      header: '공개일자',
      width: '100px',
      render: (content) => {
        const formatted = formatDateForList(content.published_at || content.scheduled_at);
        if (!formatted) return '-';
        return (
          <div css={dateStyles}>
            <span>{formatted.date}</span>
            <span css={timeStyles}>{formatted.time}</span>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: '상태',
      width: '100px',
      render: (content) => <StatusBadge status={mapStatusToBadge(content)} />,
    },
  ];

  if (isLoading) {
    return <div css={loadingStyles}>로딩 중...</div>;
  }

  return (
    <div>
      <Table
        columns={columns}
        data={data?.contents || []}
        keyExtractor={(content) => content.id}
        onRowClick={handleRowClick}
        emptyMessage="콘텐츠가 없습니다."
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

const titleCellStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
});

const titleTextStyles = css({
  flex: 1,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

const pushButtonStyles = css({
  opacity: 0,
  transition: 'opacity 0.2s',
  'tr:hover &': {
    opacity: 1,
  },
});

const dateStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2px',
  fontSize: '13px',
  color: colors.dark,
});

const timeStyles = css({
  color: colors.grey500,
});

const loadingStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px',
  color: colors.grey500,
});
