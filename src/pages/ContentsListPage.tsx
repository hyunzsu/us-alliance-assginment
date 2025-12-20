import { css } from '@emotion/react';
import { colors } from '@/shared/ui/theme';
import { ContentList } from '@/features/content/list/ui';

export default function ContentsListPage() {
  return (
    <div css={pageStyles}>
      <div css={headerStyles}>
        <h1 css={titleStyles}>콘텐츠 관리</h1>
      </div>
      <ContentList />
    </div>
  );
}

const pageStyles = css({
  width: '100%',
});

const headerStyles = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '40px',
  marginBottom: '60px',
});

const titleStyles = css({
  fontSize: '32px',
  fontWeight: 700,
  color: colors.dark,
});
