import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { css } from '@emotion/react';
import { SubHeader, Input, Button, RadioButton, ConfirmModal } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { useModal } from '@/shared/hooks';
import { useCreateNotification, alarmSchema, type AlarmFormData } from '../api';

export default function AlarmForm() {
  const navigate = useNavigate();

  const {
    isModalOpen: isConfirmOpen,
    handleModalOpen: openConfirm,
    handleModalClose: closeConfirm,
  } = useModal();

  const createNotification = useCreateNotification();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AlarmFormData>({
    resolver: zodResolver(alarmSchema),
    defaultValues: {
      title: '',
      targetType: 'all',
      scheduledDate: '',
      scheduledTime: '',
    },
  });

  const handleSendClick = useCallback(() => {
    handleSubmit(() => {
      openConfirm();
    })();
  }, [handleSubmit, openConfirm]);

  const handleSend = useCallback(() => {
    const formData = watch();

    let scheduled_at: string | undefined;
    if (formData.scheduledDate && formData.scheduledTime) {
      scheduled_at = `${formData.scheduledDate}T${formData.scheduledTime}:00`;
    }

    createNotification.mutate(
      {
        title: formData.title,
        target_type: formData.targetType,
        scheduled_at,
      },
      {
        onSuccess: () => {
          closeConfirm();
          navigate('/alarm');
        },
        onError: (error) => {
          console.error('Failed to send notification:', error);
          alert('알림 발송에 실패했습니다.');
        },
      }
    );
  }, [closeConfirm, createNotification, navigate, watch]);

  return (
    <div css={containerStyles}>
      <SubHeader
        title="알람작성"
        actions={
          <Button onClick={handleSendClick} disabled={createNotification.isPending}>
            {createNotification.isPending ? '발송 중...' : '발송하기'}
          </Button>
        }
      />

      <form css={formStyles}>
        {/* 대상자 */}
        <div css={fieldStyles}>
          <label css={labelStyles}>대상자</label>
          <Controller
            name="targetType"
            control={control}
            render={({ field }) => (
              <div css={radioGroupStyles}>
                <RadioButton
                  name="targetType"
                  value="all"
                  checked={field.value === 'all'}
                  onChange={() => field.onChange('all')}
                  label="전체"
                />
                <RadioButton
                  name="targetType"
                  value="follower"
                  checked={field.value === 'follower'}
                  onChange={() => field.onChange('follower')}
                  label="팔로워"
                />
                <RadioButton
                  name="targetType"
                  value="member"
                  checked={field.value === 'member'}
                  onChange={() => field.onChange('member')}
                  label="멤버십"
                />
              </div>
            )}
          />
        </div>

        {/* 제목 */}
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="제목"
              placeholder="알람 제목을 입력해주세요"
              isError={!!errors.title}
              errorMessage={errors.title?.message}
            />
          )}
        />

        {/* 시간 */}
        <div css={fieldStyles}>
          <label css={labelStyles}>시간</label>
          <div css={dateTimeRowStyles}>
            <Controller
              name="scheduledDate"
              control={control}
              render={({ field }) => (
                <input
                  type="date"
                  value={field.value}
                  onChange={field.onChange}
                  css={[
                    dateInputStyles,
                    (errors.scheduledDate || errors.scheduledTime) && errorInputStyles,
                  ]}
                  placeholder="날짜를 선택하세요"
                />
              )}
            />
            <Controller
              name="scheduledTime"
              control={control}
              render={({ field }) => (
                <input
                  type="time"
                  value={field.value}
                  onChange={field.onChange}
                  css={[
                    timeInputStyles,
                    (errors.scheduledDate || errors.scheduledTime) && errorInputStyles,
                  ]}
                />
              )}
            />
          </div>
          {(errors.scheduledDate || errors.scheduledTime) && (
            <span css={errorMessageStyles}>
              {errors.scheduledDate?.message || errors.scheduledTime?.message}
            </span>
          )}
        </div>
      </form>

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={closeConfirm}
        onConfirm={handleSend}
        title="알림 발송"
        message="푸시 알림을 발송하시겠습니까?"
        confirmText="발송"
        cancelText="취소"
      />
    </div>
  );
}

const containerStyles = css({
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 24px',
  marginBottom: '300px',
  width: '100%',
});

const formStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  padding: '32px 0',
});

const fieldStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  color: colors.blueGrey300,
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
  height: '48px',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: '8px',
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
  height: '48px',
  padding: '0 12px',
  border: `1px solid ${colors.grey300}`,
  borderRadius: '8px',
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
  marginTop: '4px',
});
