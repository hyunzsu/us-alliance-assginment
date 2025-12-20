import { ReactNode } from 'react';
import { css, SerializedStyles } from '@emotion/react';
import { colors } from '../../theme';

export interface TableColumn<T> {
  key: string;
  header: string;
  width?: string;
  render?: (item: T, index: number) => ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  overrideCss?: SerializedStyles;
}

export default function Table<T>({
  columns,
  data,
  keyExtractor,
  onRowClick,
  emptyMessage = '데이터가 없습니다.',
  overrideCss,
}: TableProps<T>) {
  return (
    <div css={[containerStyles, overrideCss]}>
      <table css={tableStyles}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                css={headerCellStyles}
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} css={emptyStyles}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={keyExtractor(item)}
                css={[rowStyles, onRowClick && clickableRowStyles]}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column) => (
                  <td key={column.key} css={cellStyles}>
                    {column.render
                      ? column.render(item, index)
                      : (item as Record<string, unknown>)[column.key] as ReactNode}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const containerStyles = css({
  width: '100%',
  overflow: 'auto',
  backgroundColor: colors.white,
  borderRadius: 'var(--radius-md)',
  border: `1px solid ${colors.grey200}`,
});

const tableStyles = css({
  width: '100%',
  borderCollapse: 'collapse',
});

const headerCellStyles = css({
  padding: '14px 16px',
  textAlign: 'left',
  fontSize: '13px',
  fontWeight: 600,
  color: colors.grey500,
  backgroundColor: colors.grey000,
  borderBottom: `1px solid ${colors.grey200}`,
  whiteSpace: 'nowrap',
});

const rowStyles = css({
  borderBottom: `1px solid ${colors.grey200}`,

  '&:last-child': {
    borderBottom: 'none',
  },
});

const clickableRowStyles = css({
  cursor: 'pointer',
  transition: 'background-color 0.2s',

  '&:hover': {
    backgroundColor: colors.grey000,
  },
});

const cellStyles = css({
  padding: '14px 16px',
  fontSize: '14px',
  color: colors.dark,
  verticalAlign: 'middle',
});

const emptyStyles = css({
  padding: '48px 16px',
  textAlign: 'center',
  fontSize: '14px',
  color: colors.grey500,
});
