import { useNavigate } from 'react-router-dom';
import { css } from '@emotion/react';
import { Table, StatusBadge, Button, Pagination } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import type { TableColumn } from '@/shared/ui/@molecules/table/Table';
import type { Content } from '@/entities/content/types';
import type { BadgeStatus } from '@/shared/ui/@atoms/status-badge/StatusBadge';

interface ContentTableProps {
  contents: Content[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

const mapStatusToBadge = (content: Content): BadgeStatus => {
  if (content.publish_status === 'scheduled') return 'scheduled';
  if (content.publish_status === 'draft') return 'draft';
  return content.status;
};

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

export default function ContentTable({
  contents,
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}: ContentTableProps) {
  const navigate = useNavigate();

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
      render: (_, index) => (currentPage - 1) * 10 + index + 1,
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
      width: '120px',
      render: (content) => formatDate(content.published_at || content.scheduled_at),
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
        data={contents}
        keyExtractor={(content) => content.id}
        onRowClick={handleRowClick}
        emptyMessage="콘텐츠가 없습니다."
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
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

const loadingStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px',
  color: colors.grey500,
});
