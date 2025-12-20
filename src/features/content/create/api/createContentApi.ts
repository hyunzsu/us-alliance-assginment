import { useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { CreateContentPayload, Content } from '@/entities/content';

export interface CreateAndPublishData extends CreateContentPayload {
  status: 'public' | 'private';
  scheduled_at?: string;
}

/**
 * 콘텐츠 생성 + 발행 API
 */
const createAndPublish = async (data: CreateAndPublishData): Promise<Content> => {
  const { status, scheduled_at, ...contentData } = data;
  const contentRes = await defaultAxios.post('/contents', contentData);
  const res = await defaultAxios.patch(`/contents/${contentRes.data.id}/status`, { status, scheduled_at });

  return res.data;
};

export const useCreateAndPublish = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createAndPublish'],
    mutationFn: (data: CreateAndPublishData) => createAndPublish(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};
