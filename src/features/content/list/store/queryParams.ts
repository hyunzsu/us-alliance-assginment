import { atom } from 'jotai';

/** 콘텐츠 목록 페이지 */
export const contentPageAtom = atom(1);

/** 콘텐츠 목록 아이템 수 */
export const contentItemsAtom = atom(10);

/** 콘텐츠 상태 필터 */
export const contentStatusFilterAtom = atom('');

/** 콘텐츠 카테고리 필터 */
export const contentCategoryFilterAtom = atom('');

/** 콘텐츠 목록 조회 조건 (query string) */
export const contentQueryStringAtom = atom((get) => {
  const page = get(contentPageAtom);
  const limit = get(contentItemsAtom);
  const status = get(contentStatusFilterAtom);
  const category = get(contentCategoryFilterAtom);

  const params: Record<string, string> = {
    page: String(page),
    limit: String(limit),
  };

  if (status) params.status = status;
  if (category) params.category = category;

  const searchParams = new URLSearchParams(params);
  return `?${searchParams.toString()}`;
});

/** 필터 적용 여부 확인 */
export const hasContentFilterAtom = atom((get) => {
  const status = get(contentStatusFilterAtom);
  const category = get(contentCategoryFilterAtom);

  return status !== '' || category !== '';
});

/** 콘텐츠 필터 초기화 */
export const resetContentFiltersAtom = atom(null, (_, set) => {
  set(contentPageAtom, 1);
  set(contentItemsAtom, 10);
  set(contentStatusFilterAtom, '');
  set(contentCategoryFilterAtom, '');
});
