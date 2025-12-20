import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export type BadgeStatus =
  | 'public'
  | 'private'
  | 'scheduled'
  | 'draft'
  | 'sent'
  | 'pending'
  | 'failed';

export interface StatusBadgeProps {
  status: BadgeStatus;
  overrideCss?: SerializedStyles;
}

const statusConfig: Record<
  BadgeStatus,
  { label: string; color: string; bgColor: string }
> = {
  public: {
    label: '공개',
    color: colors.blueGreen70,
    bgColor: colors.blueGreen10,
  },
  private: {
    label: '비공개',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  scheduled: {
    label: '예약',
    color: colors.yellow100,
    bgColor: colors.yellow10,
  },
  draft: {
    label: '임시저장',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  sent: {
    label: '발송',
    color: colors.blueGreen70,
    bgColor: colors.blueGreen10,
  },
  pending: {
    label: '미발송',
    color: colors.grey500,
    bgColor: colors.grey100,
  },
  failed: {
    label: '실패',
    color: colors.red100,
    bgColor: colors.red10,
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
      <span
        css={css({
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: config.color,
        })}
      />
      {config.label}
    </span>
  );
}

const badgeStyles = css({
  width: '44px',
  height: '24px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2px',
  padding: '6px',
  borderRadius: '8px',
  fontSize: '12px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
});
