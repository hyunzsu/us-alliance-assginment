import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { css } from '@emotion/react';
import { useModal } from '@/shared/hooks';
import { Button, ConfirmModal } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import {
  contentSchema,
  type ContentFormData,
  DEFAULT_CONTENT_FORM_VALUES,
} from '@/entities/content';
import { useContent, useUpdateContent, useDeleteContent, useUpdateContentStatus } from '../api';
import { ContentFormBase, ContentFormFields } from '../../shared/ui';

export default function ContentEditForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: content, isLoading: isContentLoading } = useContent(id!);
  const updateContent = useUpdateContent();
  const deleteContent = useDeleteContent();
  const updateStatus = useUpdateContentStatus();

  const {
    isModalOpen: isDeleteModalOpen,
    handleModalOpen: handleDeleteModalOpen,
    handleModalClose: handleDeleteModalClose,
  } = useModal();

  const methods = useForm<ContentFormData>({
    resolver: zodResolver(contentSchema),
    mode: 'onChange',
    defaultValues: DEFAULT_CONTENT_FORM_VALUES,
  });

  const { handleSubmit, reset, formState: { isDirty } } = methods;

  // 콘텐츠 데이터 로드 시 폼 초기화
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
    <>
      <ContentFormBase
        title="콘텐츠 수정"
        methods={methods}
        actions={
          <div css={actionsStyles}>
            <Button
              variant="outline"
              onClick={handleDeleteModalOpen}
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
            <Button
              onClick={handleSave}
              disabled={!isDirty || updateContent.isPending}
            >
              {updateContent.isPending ? '저장 중...' : '저장'}
            </Button>
          </div>
        }
      >
        <ContentFormFields />
      </ContentFormBase>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        onConfirm={handleDelete}
        title="콘텐츠 삭제"
        message="정말 이 콘텐츠를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        confirmText="삭제"
        cancelText="취소"
        isDestructive
      />
    </>
  );
}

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
