export type ContentStatus = 'public' | 'private';
export type PublishStatus = 'draft' | 'published' | 'scheduled';

export interface Content {
  id: string;
  title: string;
  body: string;
  categories: string[];
  link_url?: string;
  status: ContentStatus;
  publish_status: PublishStatus;
  published_at?: string;
  scheduled_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ContentListResponse {
  contents: Content[];
  page: number;
  limit: number;
  total: number;
}

export interface CreateContentPayload {
  title: string;
  body: string;
  categories: string[];
  link_url?: string;
}

export interface UpdateContentPayload extends CreateContentPayload {
  id: string;
}

export interface ContentStatusPayload {
  status: ContentStatus;
}

export interface ContentSchedulePayload {
  scheduled_at: string;
}

export const CATEGORY_OPTIONS = [
  { value: 'giants', label: '자이언츠' },
  { value: 'realEstate', label: '부동산' },
  { value: 'investment', label: '투자' },
  { value: 'manis', label: '마니스' },
  { value: 'economicReport', label: '경제리포트' },
  { value: 'foreignStocks', label: '해외주식' },
  { value: 'beginnerInvesting', label: '생초보배' },
  { value: 'valueEconomy', label: '가치경제' },
  { value: 'propertyTax', label: '재산세금' },
  { value: 'privateConsignment', label: '민간위탁' },
];
