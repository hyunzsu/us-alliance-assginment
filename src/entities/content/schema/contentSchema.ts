import { z } from 'zod';

export const contentSchema = z.object({
  title: z
    .string()
    .min(1, '제목을 입력해주세요')
    .max(50, '제목은 50자 이내로 입력해주세요'),
  body: z
    .string()
    .min(1, '내용을 입력해주세요')
    .max(500, '내용은 500자 이내로 입력해주세요'),
  categories: z
    .array(z.string())
    .min(1, '카테고리를 1개 이상 선택해주세요')
    .max(3, '카테고리는 최대 3개까지 선택 가능합니다'),
  link_url: z
    .string()
    .url({ message: '올바른 URL 형식이 아닙니다' })
    .optional()
    .or(z.literal('')),
});

export type ContentFormData = z.infer<typeof contentSchema>;

export const DEFAULT_CONTENT_FORM_VALUES: ContentFormData = {
  title: '',
  body: '',
  categories: [],
  link_url: '',
};
