import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { Content, ContentFormData } from '@/entities/content';

export interface UpdateContentData extends ContentFormData {
  id: string;
}

export interface UpdateStatusData {
  id: string;
  status: 'public' | 'private';
  scheduled_at?: string;
}

/**
 * 콘텐츠 상세 조회 API
 */
const fetchContent = async (id: string): Promise<Content> => {
  const res = await defaultAxios.get(`/contents/${id}`);
  return res.data;
};

/**
 * 콘텐츠 수정 API
 */
const updateContent = async (data: UpdateContentData): Promise<Content> => {
  const { id, ...contentData } = data;
  const res = await defaultAxios.put(`/contents/${id}`, contentData);
  return res.data;
};

/**
 * 콘텐츠 삭제 API
 */
const deleteContent = async (id: string): Promise<void> => {
  await defaultAxios.delete(`/contents/${id}`);
};

/**
 * 콘텐츠 상태 변경 API
 */
const updateContentStatus = async (data: UpdateStatusData): Promise<Content> => {
  const { id, status, scheduled_at } = data;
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
    mutationFn: (data: UpdateContentData) => updateContent(data),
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
    mutationFn: (data: string) => deleteContent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};

export const useUpdateContentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateContentStatus'],
    mutationFn: (data: UpdateStatusData) => updateContentStatus(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
      queryClient.invalidateQueries({ queryKey: ['content', data.id] });
    },
  });
};
