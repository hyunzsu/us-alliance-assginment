import { css } from '@emotion/react';
import ContentFilters from './ContentFilters';
import ContentTable from './ContentTable';

export default function ContentList() {
  return (
    <div css={containerStyles}>
      <ContentFilters />
      <ContentTable />
    </div>
  );
}

const containerStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});
