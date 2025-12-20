import { useEffect, useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { css } from '@emotion/react';
import {
  Modal,
  Button,
  Checkbox,
  RadioButton,
  ConfirmModal,
  Input,
} from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { useModal } from '@/shared/hooks';
import { formatScheduledDateTime } from '@/shared/utils';
import { publishOptionSchema, type PublishOptionFormData } from '../api';

export interface PublishOptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (data: {
    status: 'public' | 'private';
    scheduled_at?: string;
    notification_title?: string;
    send_notification: boolean;
    target_type?: 'all' | 'followers' | 'membership';
  }) => void;
  isLoading?: boolean;
  contentTitle?: string;
}

export default function PublishOptionModal({
  isOpen,
  onClose,
  onPublish,
  isLoading,
  contentTitle = '',
}: PublishOptionModalProps) {
  const {
    isModalOpen: showConfirm,
    handleModalOpen: openConfirm,
    handleModalClose: closeConfirm,
  } = useModal();

  const {
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<PublishOptionFormData>({
    resolver: zodResolver(publishOptionSchema),
    defaultValues: {
      status: 'public',
      scheduledDate: '',
      scheduledTime: '',
      sendNotification: 'send',
      targetType: 'all',
      useContentTitle: false,
      notificationTitle: '',
    },
  });

  const status = watch('status');
  const sendNotification = watch('sendNotification');
  const useContentTitle = watch('useContentTitle');

  // 모달 닫기 (닫을 때 폼 초기화)
  const closeModal = useCallback(() => {
    onClose();
    reset();
  }, [onClose, reset]);

  // 콘텐츠 제목 사용 체크 시 알림 제목 자동 설정
  useEffect(() => {
    if (useContentTitle && contentTitle) {
      setValue('notificationTitle', contentTitle);
    }
  }, [useContentTitle, contentTitle, setValue]);

  const handlePublishClick = () => {
    handleSubmit(() => {
      openConfirm();
    })();
  };

  const handleConfirm = () => {
    const formData = watch();
    let scheduled_at: string | undefined;

    if (
      formData.status === 'scheduled' &&
      formData.scheduledDate &&
      formData.scheduledTime
    ) {
      scheduled_at = `${formData.scheduledDate}T${formData.scheduledTime}:00`;
    }

    const shouldSendNotification =
      formData.status !== 'private' && formData.sendNotification === 'send';

    onPublish({
      status: formData.status === 'scheduled' ? 'public' : formData.status,
      scheduled_at,
      notification_title: shouldSendNotification
        ? formData.notificationTitle
        : undefined,
      send_notification: shouldSendNotification,
      target_type: shouldSendNotification ? formData.targetType : undefined,
    });
    closeConfirm();
  };

  // 알람 설정 표시 여부 (공개 또는 예약발행일 때만)
  const showAlarmSettings = status !== 'private';

  // 대상자 옵션 표시 여부 (발송 선택 시에만)
  const showTargetOptions = sendNotification === 'send';

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title='발행 옵션'
        overrideCss={modalStyles}
      >
        <form css={contentStyles}>
          {/* 1. 공개 여부 옵션 */}
          <div css={sectionStyles}>
            <h3 css={sectionTitleStyles}>공개 여부</h3>
            <p css={sectionDescStyles}>
              공개, 비공개, 예약 발행 3가지 옵션으로 구성됩니다.
            </p>
            <Controller
              name='status'
              control={control}
              render={({ field }) => (
                <div css={radioGroupStyles}>
                  <RadioButton
                    name='publishStatus'
                    value='public'
                    checked={field.value === 'public'}
                    onChange={() => field.onChange('public')}
                    label='공개'
                  />
                  <RadioButton
                    name='publishStatus'
                    value='private'
                    checked={field.value === 'private'}
                    onChange={() => field.onChange('private')}
                    label='비공개'
                  />
                  <RadioButton
                    name='publishStatus'
                    value='scheduled'
                    checked={field.value === 'scheduled'}
                    onChange={() => field.onChange('scheduled')}
                    label='예약발행'
                  />
                </div>
              )}
            />
          </div>

          {/* 3. 예약 시간 옵션 (예약발행 선택 시) */}
          {status === 'scheduled' && (
            <div css={sectionStyles}>
              <h3 css={sectionTitleStyles}>예약 일시</h3>
              <p css={sectionDescStyles}>
                선택된 값은 'yyyy년 mm월 dd일 hh시 mm분' 형식으로 표시됩니다.
              </p>
              <div css={dateTimeRowStyles}>
                <Controller
                  name='scheduledDate'
                  control={control}
                  render={({ field }) => (
                    <input
                      type='date'
                      value={field.value}
                      onChange={field.onChange}
                      css={[
                        dateInputStyles,
                        errors.scheduledDate && errorInputStyles,
                      ]}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  )}
                />
                <Controller
                  name='scheduledTime'
                  control={control}
                  render={({ field }) => (
                    <input
                      type='time'
                      value={field.value}
                      onChange={field.onChange}
                      css={[
                        timeInputStyles,
                        errors.scheduledDate && errorInputStyles,
                      ]}
                    />
                  )}
                />
              </div>
              {errors.scheduledDate && (
                <span css={errorMessageStyles}>
                  {errors.scheduledDate.message}
                </span>
              )}
              {watch('scheduledDate') && watch('scheduledTime') && (
                <p css={formattedDateStyles}>
                  {formatScheduledDateTime(
                    watch('scheduledDate') || '',
                    watch('scheduledTime') || ''
                  )}
                </p>
              )}
            </div>
          )}

          {/* 2. 알람 설정 옵션 (공개/예약발행 시에만 표시) */}
          {showAlarmSettings && (
            <div css={sectionStyles}>
              <h3 css={sectionTitleStyles}>알람 설정</h3>

              {/* 2-1. 발송 여부 옵션 */}
              <div css={subSectionStyles}>
                <h4 css={subSectionTitleStyles}>발송 여부</h4>
                <Controller
                  name='sendNotification'
                  control={control}
                  render={({ field }) => (
                    <div css={radioGroupStyles}>
                      <RadioButton
                        name='sendNotification'
                        value='send'
                        checked={field.value === 'send'}
                        onChange={() => field.onChange('send')}
                        label='발송'
                      />
                      <RadioButton
                        name='sendNotification'
                        value='skip'
                        checked={field.value === 'skip'}
                        onChange={() => field.onChange('skip')}
                        label='미발송'
                      />
                    </div>
                  )}
                />
              </div>

              {/* 2-2. 대상자 옵션 (발송 선택 시에만) */}
              {showTargetOptions && (
                <div css={subSectionStyles}>
                  <h4 css={subSectionTitleStyles}>대상자</h4>
                  <Controller
                    name='targetType'
                    control={control}
                    render={({ field }) => (
                      <div css={radioGroupStyles}>
                        <RadioButton
                          name='targetType'
                          value='all'
                          checked={field.value === 'all'}
                          onChange={() => field.onChange('all')}
                          label='전체'
                        />
                        <RadioButton
                          name='targetType'
                          value='followers'
                          checked={field.value === 'followers'}
                          onChange={() => field.onChange('followers')}
                          label='팔로워'
                        />
                        <RadioButton
                          name='targetType'
                          value='membership'
                          checked={field.value === 'membership'}
                          onChange={() => field.onChange('membership')}
                          label='멤버십'
                        />
                      </div>
                    )}
                  />
                </div>
              )}

              {/* 2-3. 알람 내용 옵션 (발송 선택 시에만) */}
              {showTargetOptions && (
                <div css={subSectionStyles}>
                  <h4 css={subSectionTitleStyles}>알람 내용</h4>
                  <Controller
                    name='useContentTitle'
                    control={control}
                    render={({ field }) => (
                      <div css={checkboxRowStyles}>
                        <Checkbox
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          label='콘텐츠 제목 사용'
                        />
                      </div>
                    )}
                  />
                  <Controller
                    name='notificationTitle'
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        placeholder='알림 내용을 입력해주세요'
                        disabled={useContentTitle}
                        size='medium'
                        isError={!!errors.notificationTitle}
                      />
                    )}
                  />
                  {errors.notificationTitle && (
                    <span css={errorMessageStyles}>
                      {errors.notificationTitle.message}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          <div css={buttonGroupStyles}>
            <Button variant='outline' onClick={closeModal} disabled={isLoading}>
              취소
            </Button>
            <Button
              type='button'
              onClick={handlePublishClick}
              disabled={isLoading}
            >
              {isLoading ? '발행 중...' : '발행하기'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={closeConfirm}
        onConfirm={handleConfirm}
        message='발행을 완료하시겠습니까?'
        confirmText='확인'
        cancelText='취소'
      />
    </>
  );
}

const modalStyles = css({
  maxWidth: '520px',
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

const sectionDescStyles = css({
  fontSize: '12px',
  color: colors.grey500,
  margin: 0,
});

const subSectionStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  paddingLeft: '8px',
});

const subSectionTitleStyles = css({
  fontSize: '13px',
  fontWeight: 500,
  color: colors.grey500,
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
  borderRadius: '12px',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',

  '&:focus': {
    borderColor: colors.blueGreen70,
    outline: 'none',
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const timeInputStyles = css({
  width: '140px',
  height: '40px',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: '12px',
  backgroundColor: colors.white,
  color: colors.dark,
  fontSize: '14px',

  '&:focus': {
    borderColor: colors.blueGreen70,
    outline: 'none',
    boxShadow: `0 0 0 2px ${colors.blueGreen20}`,
  },
});

const errorInputStyles = css({
  borderColor: colors.red100,

  '&:focus': {
    borderColor: colors.red100,
    boxShadow: `0 0 0 2px rgba(237, 55, 56, 0.1)`,
  },
});

const errorMessageStyles = css({
  fontSize: '12px',
  color: colors.red100,
  marginTop: '-4px',
});

const formattedDateStyles = css({
  fontSize: '13px',
  color: colors.blueGreen70,
  fontWeight: 500,
  margin: 0,
  padding: '8px 12px',
  backgroundColor: colors.blueGreen10,
  borderRadius: '12px',
});

const checkboxRowStyles = css({
  marginBottom: '8px',
});

const buttonGroupStyles = css({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '12px',
  paddingTop: '8px',
  borderTop: `1px solid ${colors.grey200}`,
});
