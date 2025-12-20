import { z } from 'zod';

export const publishOptionSchema = z
  .object({
    status: z.enum(['public', 'private', 'scheduled']),
    scheduledDate: z.string().optional(),
    scheduledTime: z.string().optional(),
    sendNotification: z.enum(['send', 'skip']),
    targetType: z.enum(['all', 'followers', 'membership']),
    useContentTitle: z.boolean(),
    notificationTitle: z.string().optional(),
  })
  // 예약발행 시 날짜/시간 필수
  .refine(
    (data) => {
      if (data.status === 'scheduled') {
        return !!data.scheduledDate && !!data.scheduledTime;
      }
      return true;
    },
    {
      message: '예약 발행 시 날짜와 시간을 입력해주세요',
      path: ['scheduledDate'],
    }
  )
  // 알림 발송 시 + 콘텐츠 제목 미사용 시 → 알림 제목 필수
  .refine(
    (data) => {
      const shouldSendNotification =
        data.status !== 'private' && data.sendNotification === 'send';

      if (shouldSendNotification && !data.useContentTitle) {
        return !!data.notificationTitle?.trim();
      }
      return true;
    },
    {
      message: '알림 내용을 입력해주세요',
      path: ['notificationTitle'],
    }
  );

export type PublishOptionFormData = z.infer<typeof publishOptionSchema>;
