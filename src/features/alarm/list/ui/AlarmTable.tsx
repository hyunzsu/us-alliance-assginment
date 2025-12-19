import { useNavigate } from 'react-router-dom';
import { css } from '@emotion/react';
import { Table, StatusBadge, Pagination } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import type { TableColumn } from '@/shared/ui/@molecules/table/Table';
import type { Notification, SendStatus } from '@/entities/alarm/types';
import type { BadgeStatus } from '@/shared/ui/@atoms/status-badge/StatusBadge';

interface AlarmTableProps {
  notifications: Notification[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

const mapSendStatusToBadge = (status: SendStatus): BadgeStatus => {
  return status as BadgeStatus;
};

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function AlarmTable({
  notifications,
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}: AlarmTableProps) {
  const navigate = useNavigate();

  const handleRowClick = (notification: Notification) => {
    navigate(`/alarm/${notification.id}/edit`);
  };

  const columns: TableColumn<Notification>[] = [
    {
      key: 'id',
      header: '번호',
      width: '80px',
      render: (_, index) => (currentPage - 1) * 10 + index + 1,
    },
    {
      key: 'title',
      header: '알림 제목',
      render: (notification) => (
        <span css={titleStyles}>{notification.title}</span>
      ),
    },
    {
      key: 'content_title',
      header: '연결된 콘텐츠',
      width: '200px',
      render: (notification) => notification.content_title || '-',
    },
    {
      key: 'sent_at',
      header: '발송일시',
      width: '160px',
      render: (notification) =>
        formatDate(notification.sent_at || notification.scheduled_at),
    },
    {
      key: 'send_status',
      header: '상태',
      width: '100px',
      render: (notification) => (
        <StatusBadge status={mapSendStatusToBadge(notification.send_status)} />
      ),
    },
  ];

  if (isLoading) {
    return <div css={loadingStyles}>로딩 중...</div>;
  }

  return (
    <div>
      <Table
        columns={columns}
        data={notifications}
        keyExtractor={(notification) => notification.id}
        onRowClick={handleRowClick}
        emptyMessage="알림이 없습니다."
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}

const titleStyles = css({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

const loadingStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px',
  color: colors.grey500,
});
