import { useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { CreateContentPayload, Content } from '@/entities/content/types';

interface PublishContentPayload extends CreateContentPayload {
  status: 'public' | 'private';
  scheduled_at?: string;
}

const createContent = async (payload: CreateContentPayload): Promise<Content> => {
  const res = await defaultAxios.post('/contents', payload);
  return res.data;
};

const publishContent = async (
  id: string,
  payload: { status: 'public' | 'private'; scheduled_at?: string }
): Promise<Content> => {
  const res = await defaultAxios.patch(`/contents/${id}/status`, payload);
  return res.data;
};

const createAndPublish = async (payload: PublishContentPayload): Promise<Content> => {
  const { status, scheduled_at, ...contentPayload } = payload;
  const content = await createContent(contentPayload);
  return publishContent(content.id, { status, scheduled_at });
};

export const useCreateContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createContent'],
    mutationFn: createContent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};

export const usePublishContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['publishContent'],
    mutationFn: ({ id, ...payload }: { id: string; status: 'public' | 'private'; scheduled_at?: string }) =>
      publishContent(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};

export const useCreateAndPublish = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createAndPublish'],
    mutationFn: createAndPublish,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};
