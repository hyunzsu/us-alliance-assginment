import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { Content, UpdateContentPayload } from '@/entities/content/types';

const fetchContent = async (id: string): Promise<Content> => {
  const res = await defaultAxios.get(`/contents/${id}`);
  return res.data;
};

const updateContent = async (payload: UpdateContentPayload): Promise<Content> => {
  const { id, ...data } = payload;
  const res = await defaultAxios.put(`/contents/${id}`, data);
  return res.data;
};

const deleteContent = async (id: string): Promise<void> => {
  await defaultAxios.delete(`/contents/${id}`);
};

const updateContentStatus = async ({
  id,
  status,
  scheduled_at,
}: {
  id: string;
  status: 'public' | 'private';
  scheduled_at?: string;
}): Promise<Content> => {
  const res = await defaultAxios.patch(`/contents/${id}/status`, { status, scheduled_at });
  return res.data;
};

export const useContent = (id: string) => {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => fetchContent(id),
    enabled: !!id,
  });
};

export const useUpdateContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateContent'],
    mutationFn: updateContent,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
      queryClient.invalidateQueries({ queryKey: ['content', data.id] });
    },
  });
};

export const useDeleteContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteContent'],
    mutationFn: deleteContent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};

export const useUpdateContentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateContentStatus'],
    mutationFn: updateContentStatus,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
      queryClient.invalidateQueries({ queryKey: ['content', data.id] });
    },
  });
};
