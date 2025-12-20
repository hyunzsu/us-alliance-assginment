import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { defaultAxios } from '@/shared/api';
import type { ContentListResponse } from '@/entities/content';
import { contentQueryStringAtom } from '../store';

/**
 * 콘텐츠 목록 조회 API
 */
const fetchContentList = async (queryString: string): Promise<ContentListResponse> => {
  const res = await defaultAxios.get(`/contents${queryString}`);
  return res.data;
};

/**
 * 콘텐츠 목록 조회 (페이지네이션 + 필터 - atom 기반)
 */
export const useContentList = () => {
  const queryString = useAtomValue(contentQueryStringAtom);

  return useQuery({
    queryKey: ['content-list', queryString],
    queryFn: () => fetchContentList(queryString),
    placeholderData: (previousData) => previousData,
  });
};

/**
 * 콘텐츠 옵션 목록 조회 (드롭다운용 - 전체 목록)
 */
export const useContentOptions = () => {
  return useQuery({
    queryKey: ['content-options'],
    queryFn: () => fetchContentList('?page=1&limit=100'),
    staleTime: 60000,
  });
};
