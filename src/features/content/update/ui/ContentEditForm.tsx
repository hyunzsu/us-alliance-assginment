import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { css } from '@emotion/react';
import { SubHeader, Input, Textarea, Button, ChipTag, ConfirmModal } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { CATEGORY_OPTIONS } from '@/entities/content/types';
import { useContent, useUpdateContent, useDeleteContent, useUpdateContentStatus } from '../api';

const contentSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요').max(50, '제목은 50자 이내로 입력해주세요'),
  body: z.string().min(1, '내용을 입력해주세요').max(500, '내용은 500자 이내로 입력해주세요'),
  categories: z.array(z.string()).min(1, '카테고리를 1개 이상 선택해주세요').max(3, '카테고리는 최대 3개까지 선택 가능합니다'),
  link_url: z.string().url('올바른 URL 형식이 아닙니다').optional().or(z.literal('')),
});

type ContentFormData = z.infer<typeof contentSchema>;

export default function ContentEditForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { data: content, isLoading: isContentLoading } = useContent(id!);
  const updateContent = useUpdateContent();
  const deleteContent = useDeleteContent();
  const updateStatus = useUpdateContentStatus();

  const {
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

  const categories = watch('categories');

  useEffect(() => {
    if (content) {
      reset({
        title: content.title,
        body: content.body,
        categories: content.categories,
        link_url: content.link_url || '',
      });
    }
  }, [content, reset]);

  const handleCategoryToggle = (categoryValue: string) => {
    const current = categories || [];
    if (current.includes(categoryValue)) {
      setValue('categories', current.filter((c) => c !== categoryValue), { shouldValidate: true });
    } else if (current.length < 3) {
      setValue('categories', [...current, categoryValue], { shouldValidate: true });
    }
  };

  const handleSave = handleSubmit(async (data) => {
    if (!id) return;

    try {
      await updateContent.mutateAsync({
        id,
        title: data.title,
        body: data.body,
        categories: data.categories,
        link_url: data.link_url || undefined,
      });
      alert('저장되었습니다.');
    } catch (error) {
      console.error('Failed to save content:', error);
      alert('저장에 실패했습니다.');
    }
  });

  const handleDelete = async () => {
    if (!id) return;

    try {
      await deleteContent.mutateAsync(id);
      navigate('/contents');
    } catch (error) {
      console.error('Failed to delete content:', error);
      alert('삭제에 실패했습니다.');
    }
  };

  const handleToggleStatus = async () => {
    if (!id || !content) return;

    const newStatus = content.status === 'public' ? 'private' : 'public';
    try {
      await updateStatus.mutateAsync({ id, status: newStatus });
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('상태 변경에 실패했습니다.');
    }
  };

  if (isContentLoading) {
    return <div css={loadingStyles}>로딩 중...</div>;
  }

  if (!content) {
    return <div css={loadingStyles}>콘텐츠를 찾을 수 없습니다.</div>;
  }

  return (
    <div css={containerStyles}>
      <SubHeader
        title="콘텐츠 수정"
        actions={
          <div css={actionsStyles}>
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(true)}
              overrideCss={deleteButtonStyles}
            >
              삭제
            </Button>
            <Button
              variant="outline"
              onClick={handleToggleStatus}
              disabled={updateStatus.isPending}
            >
              {content.status === 'public' ? '비공개로 변경' : '공개로 변경'}
            </Button>
            <Button onClick={handleSave} disabled={!isDirty || updateContent.isPending}>
              {updateContent.isPending ? '저장 중...' : '저장'}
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

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="콘텐츠 삭제"
        message="정말 이 콘텐츠를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        confirmText="삭제"
        cancelText="취소"
        isDestructive
      />
    </div>
  );
}

const containerStyles = css({
  width: '100%',
});

const loadingStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px',
  color: colors.grey500,
});

const actionsStyles = css({
  display: 'flex',
  gap: '8px',
});

const deleteButtonStyles = css({
  color: colors.red100,
  borderColor: colors.red100,
  '&:hover': {
    backgroundColor: 'rgba(237, 55, 56, 0.05)',
    borderColor: colors.red100,
  },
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
