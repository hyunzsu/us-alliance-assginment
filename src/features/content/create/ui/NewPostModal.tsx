import { useNavigate } from 'react-router-dom';
import { css } from '@emotion/react';
import { Modal } from '@/shared/ui/@molecules';
import { colors } from '@/shared/ui/theme';
import { formatDateTime } from '@/shared/utils';
import { DRAFT_STORAGE_KEY } from '@/shared/constants';

const getDraftSavedAt = (): string | null => {
  const draft = localStorage.getItem(DRAFT_STORAGE_KEY);
  if (!draft) return null;
  try {
    const parsed = JSON.parse(draft);
    return parsed.savedAt ?? null;
  } catch {
    return null;
  }
};

interface NewPostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewPostModal({ isOpen, onClose }: NewPostModalProps) {
  const navigate = useNavigate();
  // 모달이 열릴 때만 localStorage에서 읽음
  const draftSavedAt = isOpen ? getDraftSavedAt() : null;

  const handleContinueDraft = () => {
    onClose();
    navigate('/contents/write', { state: { mode: 'draft' } });
  };

  const handleNewContent = () => {
    onClose();
    navigate('/contents/write', { state: { mode: 'new' } });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title='새글쓰기'>
      <div css={optionListStyles}>
        {draftSavedAt && (
          <>
            <button css={optionStyles} onClick={handleContinueDraft}>
              <span css={iconWrapperStyles}>
                <BookmarkIcon />
              </span>
              <div css={optionContentStyles}>
                <span css={optionTitleStyles}>
                  임시 저장된 콘텐츠 이어서 쓰기
                </span>
                <span css={optionDescStyles}>
                  (임시 저장된 시간 : {formatDateTime(draftSavedAt)})
                </span>
              </div>
            </button>
            <div css={dividerStyles} />
          </>
        )}
        <button css={optionStyles} onClick={handleNewContent}>
          <span css={iconWrapperStyles}>
            <ChatIcon />
          </span>
          <div css={optionContentStyles}>
            <span css={optionTitleStyles}>콘텐츠 쓰기</span>
            <span css={optionDescStyles}>
              커뮤니티, 소통이 가능한 기본 포스트
            </span>
          </div>
        </button>
      </div>
    </Modal>
  );
}

// 북마크/태그 아이콘 (임시 저장된 콘텐츠용)
function BookmarkIcon() {
  return (
    <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
      <path
        d='M5 3C5 2.44772 5.44772 2 6 2H14C14.5523 2 15 2.44772 15 3V17L10 14L5 17V3Z'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

// 말풍선 아이콘 (콘텐츠 쓰기용)
function ChatIcon() {
  return (
    <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
      <path
        d='M17 10C17 13.866 13.866 17 10 17C8.93913 17 7.92172 16.7672 7 16.3416L3 17L3.65836 13C3.23279 12.0783 3 11.0609 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

const optionListStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

const dividerStyles = css({
  height: '1px',
  backgroundColor: colors.grey200,
  margin: '4px 0',
});

const optionStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '16px',
  backgroundColor: 'transparent',
  border: 'none',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.2s',

  '&:hover': {
    backgroundColor: colors.grey100,
  },
});

const iconWrapperStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  backgroundColor: colors.blueGrey300,
  borderRadius: '50%',
  color: colors.white,
  flexShrink: 0,
});

const optionContentStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

const optionTitleStyles = css({
  fontSize: '16px',
  fontWeight: 600,
  color: colors.blueGrey300,
});

const optionDescStyles = css({
  fontSize: '14px',
  color: colors.grey400,
});
