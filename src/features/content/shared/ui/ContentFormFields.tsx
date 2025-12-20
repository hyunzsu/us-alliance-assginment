import { useState, useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { css } from '@emotion/react';
import { Input, Textarea, Button, CheckboxLabel } from '@/shared/ui';
import { colors } from '@/shared/ui/theme';
import { CATEGORY_OPTIONS, type ContentFormData } from '@/entities/content';

export function ContentFormFields() {
  const [linkInput, setLinkInput] = useState('');

  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<ContentFormData>();

  const categories = watch('categories');
  const title = watch('title');
  const body = watch('body');
  const linkUrl = watch('link_url');

  const handleCategoryToggle = useCallback(
    (categoryValue: string) => {
      const current = categories || [];
      if (current.includes(categoryValue)) {
        setValue(
          'categories',
          current.filter((c) => c !== categoryValue),
          { shouldValidate: true }
        );
      } else if (current.length < 3) {
        setValue('categories', [...current, categoryValue], {
          shouldValidate: true,
        });
      }
    },
    [categories, setValue]
  );

  const handleAddLink = useCallback(() => {
    if (linkInput.trim()) {
      setValue('link_url', linkInput.trim(), { shouldValidate: true });
      setLinkInput('');
    }
  }, [linkInput, setValue]);

  const handleRemoveLink = useCallback(() => {
    setValue('link_url', '', { shouldValidate: true });
  }, [setValue]);

  return (
    <>
      {/* 카테고리 섹션 */}
      <div css={sectionStyles}>
        <div css={fieldStyles}>
          <label css={labelStyles}>카테고리</label>
          <span css={descriptionStyles}>
            카테고리를 선택하여 발행할 커뮤니티 글 분야를 선택해
            보세요.(최대3개)
          </span>
        </div>
        <div css={categoryGridStyles}>
          {CATEGORY_OPTIONS.map((option) => (
            <CheckboxLabel
              key={option.value}
              label={option.label}
              checked={categories?.includes(option.value)}
              onChange={() => handleCategoryToggle(option.value)}
            />
          ))}
        </div>
        {errors.categories && (
          <span css={errorStyles}>{errors.categories.message}</span>
        )}
      </div>

      <div css={dividerStyles} />

      {/* 제목 섹션 */}
      <div css={sectionStyles}>
        <label css={labelStyles}>제목</label>
        <Input
          {...register('title')}
          value={title || ''}
          placeholder='제목을 입력해주세요. (최대 50자)'
          showCounter
          maxLength={50}
          currentLength={title?.length || 0}
          isError={!!errors.title}
          errorMessage={errors.title?.message}
        />
      </div>

      {/* 내용 섹션 */}
      <div css={sectionStyles}>
        <label css={labelStyles}>내용</label>
        <Textarea
          {...register('body')}
          placeholder='내용을 입력해주세요. (최대 500자)'
          rows={6}
          showCounter
          maxLength={500}
          currentLength={body?.length || 0}
          isError={!!errors.body}
          errorMessage={errors.body?.message}
        />
      </div>

      <div css={dividerStyles} />

      {/* 링크 섹션 */}
      <div css={sectionStyles}>
        <label css={labelStyles}>링크</label>
        <div css={linkInputWrapperStyles}>
          <Input
            value={linkInput}
            onChange={(e) => setLinkInput(e.target.value)}
            onReset={() => setLinkInput('')}
            placeholder='삽입할 링크를 입력해주세요.'
            disabled={!!linkUrl}
          />
          <Button
            type='button'
            onClick={handleAddLink}
            disabled={!linkInput.trim() || !!linkUrl}
          >
            삽입
          </Button>
        </div>
        {linkUrl && (
          <div css={addedLinkStyles}>
            <span css={linkTextStyles}>{linkUrl}</span>
            <button
              type='button'
              css={removeLinkButtonStyles}
              onClick={handleRemoveLink}
            >
              <CloseIcon />
            </button>
          </div>
        )}
        {errors.link_url && (
          <span css={errorStyles}>{errors.link_url.message}</span>
        )}
      </div>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
      <path
        d='M12 4L4 12M4 4L12 12'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

const sectionStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});

const fieldStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

const labelStyles = css({
  fontSize: '20px',
  fontWeight: 600,
  color: colors.blueGrey300,
});

const descriptionStyles = css({
  fontSize: '12px',
  fontWeight: 500,
  color: colors.grey400,
});

const categoryGridStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
});

const dividerStyles = css({
  height: '1px',
  backgroundColor: colors.grey200,
});

const linkInputWrapperStyles = css({
  display: 'flex',
  gap: '8px',
  alignItems: 'flex-start',
});

const addedLinkStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  backgroundColor: colors.grey100,
  borderRadius: 'var(--radius-md)',
});

const linkTextStyles = css({
  fontSize: '14px',
  color: colors.blueGrey300,
});

const removeLinkButtonStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px',
  backgroundColor: 'transparent',
  border: 'none',
  borderRadius: '50%',
  cursor: 'pointer',
  color: colors.grey500,
  transition: 'all 0.2s',

  '&:hover': {
    backgroundColor: colors.grey200,
    color: colors.blueGrey300,
  },
});

const errorStyles = css({
  fontSize: '12px',
  color: colors.red100,
});
