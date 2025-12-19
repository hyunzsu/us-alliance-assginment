export type SendStatus = 'pending' | 'sent' | 'failed';
export type TargetType = 'all';
export type AlarmType = 'general' | 'content';

export interface Notification {
  id: string;
  title: string;
  content_id?: string;
  content_title?: string;
  target_type: TargetType;
  send_status: SendStatus;
  scheduled_at?: string;
  sent_at?: string;
  created_at: string;
  updated_at: string;
}

export interface NotificationListResponse {
  notifications: Notification[];
  page: number;
  limit: number;
  total: number;
}

export interface CreateNotificationPayload {
  title: string;
  content_id?: string;
  target_type: TargetType;
  scheduled_at?: string;
}

export interface UpdateNotificationPayload extends CreateNotificationPayload {
  id: string;
}
