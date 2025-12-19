import { useQuery } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { ContentListResponse } from '@/entities/content/types';

interface ContentListParams {
  page: number;
  limit: number;
  status?: string;
  category?: string;
}

const fetchContentList = async ({
  page,
  limit,
  status,
  category,
}: ContentListParams): Promise<ContentListResponse> => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (status) params.append('status', status);
  if (category) params.append('category', category);

  const res = await defaultAxios.get(`/contents?${params}`);
  return res.data;
};

export const useContentList = (
  page: number,
  limit: number,
  status?: string,
  category?: string
) => {
  return useQuery({
    queryKey: ['content-list', page, limit, status, category],
    queryFn: () => fetchContentList({ page, limit, status, category }),
    staleTime: 30000,
  });
};
