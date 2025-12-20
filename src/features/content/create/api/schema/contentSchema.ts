import { type ContentFormData } from '@/entities/content';

export interface DraftData extends ContentFormData {
  savedAt: string;
}
