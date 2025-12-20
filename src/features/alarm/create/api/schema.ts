import { z } from 'zod';

export const alarmSchema = z.object({
  title: z.string().min(1, '필수 정보입니다.'),
  targetType: z.enum(['all', 'follower', 'member']),
  scheduledDate: z.string().min(1, '필수 정보입니다.'),
  scheduledTime: z.string().min(1, '필수 정보입니다.'),
});

export type AlarmFormData = z.infer<typeof alarmSchema>;
