import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export type BadgeStatus = 'public' | 'private' | 'scheduled' | 'draft' | 'sent' | 'pending' | 'failed';

export interface StatusBadgeProps {
  status: BadgeStatus;
  overrideCss?: SerializedStyles;
}

const statusConfig: Record<BadgeStatus, { label: string; color: string; bgColor: string }> = {
  public: {
    label: '공개',
    color: colors.primary,
    bgColor: colors.primaryLight,
  },
  private: {
    label: '비공개',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  scheduled: {
    label: '예약',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
  },
  draft: {
    label: '임시저장',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  sent: {
    label: '발송완료',
    color: colors.primary,
    bgColor: colors.primaryLight,
  },
  pending: {
    label: '대기중',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  failed: {
    label: '실패',
    color: colors.red100,
    bgColor: 'rgba(237, 55, 56, 0.1)',
  },
};

export default function StatusBadge({ status, overrideCss }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      css={[
        badgeStyles,
        css({
          color: config.color,
          backgroundColor: config.bgColor,
        }),
        overrideCss,
      ]}
    >
      {config.label}
    </span>
  );
}

const badgeStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '12px',
  fontWeight: 500,
  whiteSpace: 'nowrap',
});
