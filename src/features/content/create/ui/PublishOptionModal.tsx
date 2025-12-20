import { useState } from 'react';
import { css } from '@emotion/react';
import { Modal, Button, Input, Checkbox, RadioButton } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';

type PublishStatus = 'public' | 'private' | 'scheduled';

interface PublishOptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (data: {
    status: 'public' | 'private';
    scheduled_at?: string;
    notification_title?: string;
    send_notification: boolean;
  }) => void;
  isLoading?: boolean;
}

export default function PublishOptionModal({
  isOpen,
  onClose,
  onPublish,
  isLoading,
}: PublishOptionModalProps) {
  const [status, setStatus] = useState<PublishStatus>('public');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [notificationTitle, setNotificationTitle] = useState('');
  const [skipNotification, setSkipNotification] = useState(false);

  const handlePublish = () => {
    let scheduled_at: string | undefined;

    if (status === 'scheduled' && scheduledDate && scheduledTime) {
      scheduled_at = `${scheduledDate}T${scheduledTime}:00`;
    }

    onPublish({
      status: status === 'scheduled' ? 'public' : status,
      scheduled_at,
      notification_title: skipNotification ? undefined : notificationTitle,
      send_notification: !skipNotification,
    });
  };

  const isValid = () => {
    if (status === 'scheduled') {
      return scheduledDate && scheduledTime;
    }
    return true;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="발행 옵션"
      overrideCss={modalStyles}
    >
      <div css={contentStyles}>
        <div css={sectionStyles}>
          <h3 css={sectionTitleStyles}>발행 상태</h3>
          <div css={radioGroupStyles}>
            <RadioButton
              name="publishStatus"
              value="public"
              checked={status === 'public'}
              onChange={() => setStatus('public')}
              label="공개"
            />
            <RadioButton
              name="publishStatus"
              value="private"
              checked={status === 'private'}
              onChange={() => setStatus('private')}
              label="비공개"
            />
            <RadioButton
              name="publishStatus"
              value="scheduled"
              checked={status === 'scheduled'}
              onChange={() => setStatus('scheduled')}
              label="예약 발행"
            />
          </div>
        </div>

        {status === 'scheduled' && (
          <div css={sectionStyles}>
            <h3 css={sectionTitleStyles}>예약 일시</h3>
            <div css={dateTimeRowStyles}>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                css={dateInputStyles}
                min={new Date().toISOString().split('T')[0]}
              />
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                css={timeInputStyles}
              />
            </div>
          </div>
        )}

        <div css={sectionStyles}>
          <h3 css={sectionTitleStyles}>푸시 알림 설정</h3>
          <Input
            label="알림 제목"
            placeholder="푸시 알림에 표시될 제목을 입력해주세요"
            value={notificationTitle}
            onChange={(e) => setNotificationTitle(e.target.value)}
            disabled={skipNotification}
          />
          <div css={checkboxRowStyles}>
            <Checkbox
              checked={skipNotification}
              onChange={(e) => setSkipNotification(e.target.checked)}
              label="알림 전송 안함"
            />
          </div>
        </div>

        <div css={buttonGroupStyles}>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            취소
          </Button>
          <Button
            onClick={handlePublish}
            disabled={!isValid() || isLoading}
          >
            {isLoading ? '발행 중...' : '발행하기'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

const modalStyles = css({
  maxWidth: '480px',
});

const contentStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

const sectionStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

const sectionTitleStyles = css({
  fontSize: '14px',
  fontWeight: 600,
  color: colors.dark,
  margin: 0,
});

const radioGroupStyles = css({
  display: 'flex',
  gap: '24px',
});

const dateTimeRowStyles = css({
  display: 'flex',
  gap: '12px',
});

const dateInputStyles = css({
  flex: 1,
  height: '40px',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-md)',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',

  '&:focus': {
    borderColor: colors.blueGreen70,
    outline: 'none',
  },
});

const timeInputStyles = css({
  width: '140px',
  height: '40px',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: 'var(--radius-md)',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',

  '&:focus': {
    borderColor: colors.blueGreen70,
    outline: 'none',
  },
});

const checkboxRowStyles = css({
  marginTop: '8px',
});

const buttonGroupStyles = css({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '12px',
  paddingTop: '8px',
  borderTop: `1px solid ${colors.grey200}`,
});
