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
  { value: 'secondaryBattery', label: '2차전지' },
  { value: 'macroEconomics', label: '거시경제' },
  { value: 'economicTheory', label: '경제원론' },
  { value: 'domesticStock', label: '국내주식' },
  { value: 'companyAnalysis', label: '기업분석' },
  { value: 'safeAsset', label: '안전자산' },
  { value: 'cryptoCurrency', label: '암호화폐' },
  { value: 'investmentTech', label: '재테크' },
  { value: 'realty', label: '부동산' },
  { value: 'investmentTechnique', label: '투자기법' },
  { value: 'foreignStock', label: '해외주식' },
];
