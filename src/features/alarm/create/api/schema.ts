import { z } from 'zod';

export const alarmSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요'),
  targetType: z.enum(['all', 'follower', 'member']),
  scheduledDate: z.string().optional(),
  scheduledTime: z.string().optional(),
});

export type AlarmFormData = z.infer<typeof alarmSchema>;
