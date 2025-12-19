import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { css } from '@emotion/react';
import { SubHeader, Input, Textarea, Button, RadioButton, Dropdown, ConfirmModal } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { useCreateNotification } from '../api';
import { useContentList } from '@/features/content/list/api';
import type { AlarmType } from '@/entities/alarm/types';

const alarmSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요'),
  content_id: z.string().optional(),
  alarmType: z.enum(['general', 'content']),
});

type AlarmFormData = z.infer<typeof alarmSchema>;

export default function AlarmForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const contentIdFromUrl = searchParams.get('contentId');

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [alarmType, setAlarmType] = useState<AlarmType>(contentIdFromUrl ? 'content' : 'general');

  const createNotification = useCreateNotification();
  const { data: contentData } = useContentList(1, 100);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AlarmFormData>({
    resolver: zodResolver(alarmSchema),
    defaultValues: {
      title: '',
      content_id: contentIdFromUrl || '',
      alarmType: contentIdFromUrl ? 'content' : 'general',
    },
  });

  useEffect(() => {
    if (contentIdFromUrl) {
      setValue('content_id', contentIdFromUrl);
      setValue('alarmType', 'content');
      setAlarmType('content');
    }
  }, [contentIdFromUrl, setValue]);

  const handleAlarmTypeChange = (type: AlarmType) => {
    setAlarmType(type);
    setValue('alarmType', type);
    if (type === 'general') {
      setValue('content_id', '');
    }
  };

  const handleSendClick = () => {
    handleSubmit(() => {
      setIsConfirmModalOpen(true);
    })();
  };

  const handleSend = async () => {
    const formData = watch();

    try {
      await createNotification.mutateAsync({
        title: formData.title,
        content_id: alarmType === 'content' ? formData.content_id : undefined,
        target_type: 'all',
      });

      setIsConfirmModalOpen(false);
      navigate('/alarm');
    } catch (error) {
      console.error('Failed to send notification:', error);
      alert('알림 발송에 실패했습니다.');
    }
  };

  const contentOptions = [
    { value: '', label: '콘텐츠를 선택해주세요' },
    ...(contentData?.contents.map((content) => ({
      value: content.id,
      label: content.title,
    })) || []),
  ];

  return (
    <div css={containerStyles}>
      <SubHeader
        title="알림 발송"
        actions={
          <Button onClick={handleSendClick} disabled={createNotification.isPending}>
            {createNotification.isPending ? '발송 중...' : '발송하기'}
          </Button>
        }
      />

      <form css={formStyles}>
        <div css={fieldStyles}>
          <label css={labelStyles}>알람 종류</label>
          <div css={radioGroupStyles}>
            <RadioButton
              name="alarmType"
              value="general"
              checked={alarmType === 'general'}
              onChange={() => handleAlarmTypeChange('general')}
              label="일반"
            />
            <RadioButton
              name="alarmType"
              value="content"
              checked={alarmType === 'content'}
              onChange={() => handleAlarmTypeChange('content')}
              label="콘텐츠"
            />
          </div>
        </div>

        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="알림 제목"
              placeholder="알림 제목을 입력해주세요"
              isError={!!errors.title}
              errorMessage={errors.title?.message}
            />
          )}
        />

        {alarmType === 'content' && (
          <Controller
            name="content_id"
            control={control}
            render={({ field }) => (
              <div css={fieldStyles}>
                <label css={labelStyles}>연결할 콘텐츠</label>
                <Dropdown
                  options={contentOptions}
                  value={field.value || ''}
                  onChange={(e) => field.onChange(e.target.value)}
                  size="large"
                />
              </div>
            )}
          />
        )}
      </form>

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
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
  width: '100%',
});

const formStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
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
