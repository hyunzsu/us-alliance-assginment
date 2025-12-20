import { useQuery } from '@tanstack/react-query';
import { defaultAxios } from '@/shared/api';
import type { NotificationListResponse } from '@/entities/alarm/types';

interface AlarmListParams {
  page: number;
  limit: number;
}

const fetchAlarmList = async ({
  page,
  limit,
}: AlarmListParams): Promise<NotificationListResponse> => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const res = await defaultAxios.get(`/notifications?${params}`);
  return res.data;
};

export const useAlarmList = (page: number, limit: number) => {
  return useQuery({
    queryKey: ['alarm-list', page, limit],
    queryFn: () => fetchAlarmList({ page, limit }),
    staleTime: 30000,
  });
};
