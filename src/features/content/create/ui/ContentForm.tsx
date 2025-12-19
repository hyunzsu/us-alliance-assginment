import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { css } from '@emotion/react';
import { SubHeader, Input, Textarea, Button, ChipTag } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { CATEGORY_OPTIONS } from '@/entities/content/types';
import { DRAFT_STORAGE_KEY } from '@/shared/constants';
import PublishOptionModal from './PublishOptionModal';
import { useCreateAndPublish } from '../api';

const contentSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요').max(50, '제목은 50자 이내로 입력해주세요'),
  body: z.string().min(1, '내용을 입력해주세요').max(500, '내용은 500자 이내로 입력해주세요'),
  categories: z.array(z.string()).min(1, '카테고리를 1개 이상 선택해주세요').max(3, '카테고리는 최대 3개까지 선택 가능합니다'),
  link_url: z.string().url('올바른 URL 형식이 아닙니다').optional().or(z.literal('')),
});

type ContentFormData = z.infer<typeof contentSchema>;

interface DraftData extends ContentFormData {
  savedAt: string;
}

export default function ContentForm() {
  const navigate = useNavigate();
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const createAndPublish = useCreateAndPublish();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = useForm<ContentFormData>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      title: '',
      body: '',
      categories: [],
      link_url: '',
    },
  });

  const title = watch('title');
  const body = watch('body');
  const categories = watch('categories');

  useEffect(() => {
    const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (savedDraft) {
      try {
        const draft: DraftData = JSON.parse(savedDraft);
        reset({
          title: draft.title,
          body: draft.body,
          categories: draft.categories,
          link_url: draft.link_url || '',
        });
      } catch {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    }
  }, [reset]);

  const handleSaveDraft = () => {
    const draftData: DraftData = {
      title,
      body,
      categories,
      link_url: watch('link_url') || '',
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
    alert('임시저장되었습니다.');
  };

  const handleCategoryToggle = (categoryValue: string) => {
    const current = categories || [];
    if (current.includes(categoryValue)) {
      setValue('categories', current.filter((c) => c !== categoryValue), { shouldValidate: true });
    } else if (current.length < 3) {
      setValue('categories', [...current, categoryValue], { shouldValidate: true });
    }
  };

  const handlePublishClick = () => {
    handleSubmit(() => {
      setIsPublishModalOpen(true);
    })();
  };

  const handlePublish = async (publishData: {
    status: 'public' | 'private';
    scheduled_at?: string;
    notification_title?: string;
    send_notification: boolean;
  }) => {
    const formData = watch();
    try {
      await createAndPublish.mutateAsync({
        title: formData.title,
        body: formData.body,
        categories: formData.categories,
        link_url: formData.link_url || undefined,
        status: publishData.status,
        scheduled_at: publishData.scheduled_at,
      });

      localStorage.removeItem(DRAFT_STORAGE_KEY);
      setIsPublishModalOpen(false);
      navigate('/contents');
    } catch (error) {
      console.error('Failed to publish content:', error);
      alert('발행에 실패했습니다.');
    }
  };

  return (
    <div css={containerStyles}>
      <SubHeader
        title="새 콘텐츠 작성"
        actions={
          <div css={actionsStyles}>
            <Button variant="outline" onClick={handleSaveDraft} disabled={!isDirty}>
              임시저장
            </Button>
            <Button onClick={handlePublishClick}>
              발행하기
            </Button>
          </div>
        }
      />

      <form css={formStyles}>
        <div css={fieldStyles}>
          <label css={labelStyles}>
            카테고리 <span css={requiredStyles}>*</span>
            <span css={hintStyles}>(1~3개 선택)</span>
          </label>
          <div css={categoryGridStyles}>
            {CATEGORY_OPTIONS.map((option) => (
              <ChipTag
                key={option.value}
                label={option.label}
                isSelected={categories?.includes(option.value)}
                onClick={() => handleCategoryToggle(option.value)}
              />
            ))}
          </div>
          {errors.categories && (
            <span css={errorStyles}>{errors.categories.message}</span>
          )}
        </div>

        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="제목"
              placeholder="제목을 입력해주세요"
              maxLength={50}
              currentLength={field.value?.length || 0}
              isError={!!errors.title}
              errorMessage={errors.title?.message}
            />
          )}
        />

        <Controller
          name="body"
          control={control}
          render={({ field }) => (
            <Textarea
              {...field}
              label="내용"
              placeholder="내용을 입력해주세요"
              rows={10}
              maxLength={500}
              currentLength={field.value?.length || 0}
              isError={!!errors.body}
              errorMessage={errors.body?.message}
            />
          )}
        />

        <Controller
          name="link_url"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="링크 (선택)"
              placeholder="https://example.com"
              isError={!!errors.link_url}
              errorMessage={errors.link_url?.message}
            />
          )}
        />
      </form>

      <PublishOptionModal
        isOpen={isPublishModalOpen}
        onClose={() => setIsPublishModalOpen(false)}
        onPublish={handlePublish}
        isLoading={createAndPublish.isPending}
      />
    </div>
  );
}

const containerStyles = css({
  width: '100%',
});

const actionsStyles = css({
  display: 'flex',
  gap: '8px',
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
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
});

const requiredStyles = css({
  color: colors.red100,
});

const hintStyles = css({
  fontSize: '12px',
  color: colors.grey500,
  fontWeight: 400,
});

const categoryGridStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
});

const errorStyles = css({
  fontSize: '12px',
  color: colors.red100,
});
