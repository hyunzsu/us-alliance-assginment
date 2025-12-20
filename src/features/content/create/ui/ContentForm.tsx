import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { css } from '@emotion/react';
import { useModal } from '@/shared/hooks';
import { DRAFT_STORAGE_KEY } from '@/shared/constants';
import { Button } from '@/shared/ui';
import {
  contentSchema,
  type ContentFormData,
  DEFAULT_CONTENT_FORM_VALUES,
} from '@/entities/content';
import { useCreateAndPublish, type DraftData } from '../api';
import { ContentFormBase, ContentFormFields, PublishOptionModal } from '../../shared/ui';

// 초기 draft 데이터 로드 (동기)
const getInitialDraftValues = (): ContentFormData | undefined => {
  const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
  if (!savedDraft) return undefined;

  try {
    const draft: DraftData = JSON.parse(savedDraft);
    return {
      title: draft.title,
      body: draft.body,
      categories: draft.categories,
      link_url: draft.link_url || '',
    };
  } catch {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    return undefined;
  }
};

interface LocationState {
  mode?: 'new' | 'draft';
}

export default function ContentForm() {
  const { mutate: createAndPublish, isPending } = useCreateAndPublish();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;
  const mode = state?.mode ?? 'new';

  // mode가 'draft'일 때만 저장된 값 불러오기
  const defaultValues = mode === 'draft' ? getInitialDraftValues() : undefined;

  const methods = useForm<ContentFormData>({
    resolver: zodResolver(contentSchema),
    mode: 'onChange',
    defaultValues: defaultValues ?? DEFAULT_CONTENT_FORM_VALUES,
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = methods;

  const {
    isModalOpen: isPublishModalOpen,
    handleModalOpen: handlePublishModalOpen,
    handleModalClose: handlePublishModalClose,
  } = useModal();

  // 임시저장 핸들러
  const handleSaveDraft = useCallback(() => {
    const data = methods.getValues();
    const draftData: DraftData = {
      ...data,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
    alert('임시저장되었습니다.');
  }, [methods]);

  // 발행하기 버튼 클릭 (모달 열기)
  const handleFormSubmit = useCallback(() => {
    handlePublishModalOpen();
  }, [handlePublishModalOpen]);

  // 발행 처리
  const handlePublish = useCallback(
    (publishData: {
      status: 'public' | 'private';
      scheduled_at?: string;
      notification_title?: string;
      send_notification: boolean;
    }) => {
      const formData = methods.getValues();

      createAndPublish(
        {
          title: formData.title,
          body: formData.body,
          categories: formData.categories,
          link_url: formData.link_url || undefined,
          status: publishData.status,
          scheduled_at: publishData.scheduled_at,
        },
        {
          onSuccess: () => {
            localStorage.removeItem(DRAFT_STORAGE_KEY);
            handlePublishModalClose();
            navigate('/contents');
          },
          onError: (error) => {
            console.error('Failed to publish content:', error);
            alert('발행에 실패했습니다.');
          },
        }
      );
    },
    [createAndPublish, handlePublishModalClose, methods, navigate]
  );

  return (
    <>
      <ContentFormBase
        title='콘텐츠 쓰기'
        methods={methods}
        actions={
          <div css={actionsStyles}>
            <Button
              importance='secondary'
              onClick={handleSaveDraft}
              disabled={!isDirty}
            >
              임시저장
            </Button>
            <Button
              onClick={handleSubmit(handleFormSubmit)}
              disabled={isPending}
            >
              발행하기
            </Button>
          </div>
        }
      >
        <ContentFormFields />
      </ContentFormBase>

      <PublishOptionModal
        isOpen={isPublishModalOpen}
        onClose={handlePublishModalClose}
        onPublish={handlePublish}
        isLoading={isPending}
        contentTitle={methods.getValues('title')}
      />
    </>
  );
}

const actionsStyles = css({
  display: 'flex',
  gap: '8px',
});
