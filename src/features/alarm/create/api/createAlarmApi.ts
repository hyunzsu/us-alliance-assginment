import { useMutation, useQueryClient } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { Notification, CreateNotificationPayload } from '@/entities/alarm/types';

const createNotification = async (payload: CreateNotificationPayload): Promise<Notification> => {
  const res = await defaultAxios.post('/notifications', payload);
  return res.data;
};

export const useCreateNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createNotification'],
    mutationFn: createNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alarm-list'] });
    },
  });
};
