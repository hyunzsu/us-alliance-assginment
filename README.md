# US Alliance 금융 콘텐츠 발행 서비스

어스얼라이언스의 금융 콘텐츠 발행 서비스 어드민 페이지입니다.

## 주요 기능

- **콘텐츠 관리**: 금융 콘텐츠 작성, 수정, 삭제 및 발행 관리
- **알림 관리**: 푸시 알림 작성 및 발송 관리

---

## 기술 스택

| 분류         | 기술                         |
| ------------ | ---------------------------- |
| Framework    | React 18 + TypeScript + Vite |
| Styling      | Emotion (CSS-in-JS)          |
| Server State | TanStack Query (React Query) |
| Client State | Jotai (atomWithStorage)      |
| Form         | React Hook Form + Zod        |
| Routing      | React Router v6              |
| HTTP Client  | Axios                        |

---

## 아키텍처 패턴

### FSD (Feature-Sliced Design) + Atomic Design

프로젝트는 **FSD(Feature-Sliced Design)** 아키텍처와 **Atomic Design** 패턴을 결합하여 구성되어 있습니다.

- **FSD**: 기능 단위로 코드를 분리하여 높은 응집도와 낮은 결합도를 유지
- **Atomic Design**: UI 컴포넌트를 atoms, molecules, organisms 단위로 계층화

### 상태 관리 패턴

#### Server State (TanStack Query)

```typescript
// Query 예시 - features/{feature}/{action}/api/
export const useContentList = (page: number, limit: number) => {
  return useQuery({
    queryKey: ['content-list', page, limit],
    queryFn: () => fetchContentList(page, limit),
    staleTime: 30000,
  });
};

// Mutation 예시
export const useCreateContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createContent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-list'] });
    },
  });
};
```

#### Client State (Jotai + atomWithStorage)

```typescript
// entities/user/store/auth.ts
export const accessTokenAtom = atomWithStorage<string | null>(
  'accessToken',
  null
);
export const userAtom = atomWithStorage<User | null>('user', null);

// entities/user/hooks/useAuth.ts
export const useAuth = () => {
  const [user, setUser] = useAtom(userAtom);
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);
  // ...
};
```

### 폼 검증 패턴 (React Hook Form + Zod)

```typescript
// Zod 스키마 정의
export const alarmSchema = z.object({
  title: z.string().min(1, '필수 정보입니다.'),
  targetType: z.enum(['all', 'follower', 'member']),
  scheduledDate: z.string().min(1, '필수 정보입니다.'),
  scheduledTime: z.string().min(1, '필수 정보입니다.'),
});

// React Hook Form과 연동
const {
  control,
  handleSubmit,
  formState: { errors },
} = useForm<AlarmFormData>({
  resolver: zodResolver(alarmSchema),
});
```

### API 클라이언트 패턴

```typescript
// Axios 인스턴스 + 인터셉터
export const defaultAxios = axios.create({ baseURL: API_BASE_URL });

// Request interceptor - 토큰 자동 첨부
defaultAxios.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor - 401 처리
defaultAxios.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      clearAuthStorage();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);
```

---

## 폴더 구조

```
src/
├── app/                          # 앱 설정
│   ├── router/
│   │   └── index.tsx             # BrowserRouter + Routes 설정
│   ├── App.tsx                   # 루트 컴포넌트
│   ├── Providers.tsx             # 통합 Provider (QueryClient + Jotai)
│   └── index.ts
│
├── pages/                        # 페이지 컴포넌트 (단일 파일)
│   ├── LoginPage.tsx             # 로그인 페이지
│   ├── SignupPage.tsx            # 회원가입 페이지
│   ├── ContentsListPage.tsx      # 콘텐츠 목록 페이지
│   ├── ContentsWritePage.tsx     # 콘텐츠 작성 페이지
│   ├── ContentsEditPage.tsx      # 콘텐츠 수정 페이지
│   ├── AlarmListPage.tsx         # 알림 목록 페이지
│   ├── AlarmWritePage.tsx        # 알림 작성 페이지
│   ├── NotFoundPage.tsx          # 404 페이지
│   └── index.ts
│
├── features/                     # 기능 단위 모듈 (FSD 패턴)
│   ├── auth/                     # 인증 기능
│   │   ├── login/
│   │   │   ├── api/              # 로그인 API (React Query hooks)
│   │   │   │   └── index.ts
│   │   │   └── ui/               # 로그인 UI 컴포넌트
│   │   │       └── LoginForm.tsx
│   │   └── signup/
│   │       ├── api/
│   │       │   └── index.ts
│   │       └── ui/
│   │           └── SignupForm.tsx
│   │
│   ├── content/                  # 콘텐츠 기능
│   │   ├── list/
│   │   │   ├── api/              # 콘텐츠 목록 조회 API
│   │   │   │   └── index.ts
│   │   │   └── ui/
│   │   │       ├── ContentTable.tsx
│   │   │       └── ContentFilters.tsx
│   │   ├── create/
│   │   │   ├── api/              # 콘텐츠 생성 API
│   │   │   │   ├── index.ts
│   │   │   │   └── schema.ts     # Zod 검증 스키마
│   │   │   └── ui/
│   │   │       ├── ContentForm.tsx
│   │   │       └── index.ts
│   │   └── update/
│   │       ├── api/
│   │       │   └── index.ts
│   │       └── ui/
│   │           └── ContentEditForm.tsx
│   │
│   └── alarm/                    # 알림 기능
│       ├── list/
│       │   ├── api/
│       │   │   └── index.ts
│       │   └── ui/
│       │       └── AlarmTable.tsx
│       └── create/
│           ├── api/
│           │   ├── index.ts
│           │   └── schema.ts     # Zod 검증 스키마
│           └── ui/
│               └── AlarmForm.tsx
│
├── entities/                     # 비즈니스 엔티티
│   ├── user/
│   │   ├── store/
│   │   │   └── auth.ts           # Jotai atoms (accessToken, user)
│   │   ├── hooks/
│   │   │   └── useAuth.ts        # 인증 커스텀 훅
│   │   └── types/
│   │       └── index.ts          # User 타입 정의
│   │
│   ├── content/
│   │   └── types/
│   │       └── index.ts          # Content 타입, 상수 정의
│   │
│   └── alarm/
│       └── types/
│           └── index.ts          # Notification 타입 정의
│
└── shared/                       # 공유 리소스
    ├── api/
    │   ├── client.ts             # Axios 인스턴스 + 인터셉터
    │   └── index.ts
    │
    ├── constants/
    │   └── index.ts              # API_BASE_URL 등 상수
    │
    ├── hooks/                    # 공통 커스텀 훅
    │   ├── useModal.ts           # 모달 상태 관리
    │   ├── usePagination.ts      # 페이지네이션 상태 관리
    │   └── index.ts
    │
    ├── types/                    # 공통 타입 정의
    │   ├── axios.ts              # API 에러 타입
    │   ├── pagination.ts         # 페이지네이션 타입
    │   └── index.ts
    │
    ├── utils/                    # 유틸리티 함수
    │   ├── auth.ts               # getAccessToken, clearAuthStorage
    │   ├── format.ts             # 날짜/시간 포맷 함수
    │   └── index.ts
    │
    └── ui/                       # UI 컴포넌트 (Atomic Design)
        ├── @atoms/               # 기본 UI 컴포넌트
        │   ├── button/
        │   │   ├── Button.tsx
        │   │   └── index.ts
        │   ├── input/
        │   │   ├── Input.tsx
        │   │   └── index.ts
        │   ├── textarea/
        │   │   ├── Textarea.tsx
        │   │   └── index.ts
        │   ├── checkbox/
        │   │   ├── Checkbox.tsx
        │   │   └── index.ts
        │   ├── radio-button/
        │   │   ├── RadioButton.tsx
        │   │   └── index.ts
        │   ├── status-badge/
        │   │   ├── StatusBadge.tsx
        │   │   └── index.ts
        │   ├── chip-tag/
        │   │   ├── ChipTag.tsx
        │   │   └── index.ts
        │   └── index.ts
        │
        ├── @molecules/           # 조합 UI 컴포넌트
        │   ├── modal/
        │   │   ├── Modal.tsx
        │   │   └── index.ts
        │   ├── confirm-modal/
        │   │   ├── ConfirmModal.tsx
        │   │   └── index.ts
        │   ├── dropdown/
        │   │   ├── Dropdown.tsx
        │   │   └── index.ts
        │   ├── table/
        │   │   ├── Table.tsx
        │   │   └── index.ts
        │   └── index.ts
        │
        ├── @organisms/           # 복합 UI 컴포넌트
        │   ├── header/
        │   │   ├── Header.tsx    # GNB (Global Navigation Bar)
        │   │   └── index.ts
        │   ├── sub-header/
        │   │   ├── SubHeader.tsx
        │   │   └── index.ts
        │   ├── pagination/
        │   │   ├── Pagination.tsx
        │   │   └── index.ts
        │   ├── publish-option-modal/
        │   │   ├── PublishOptionModal.tsx
        │   │   └── index.ts
        │   └── index.ts
        │
        ├── theme/                # 테마 설정
        │   ├── GlobalStyles.tsx  # 글로벌 스타일
        │   ├── theme.ts          # 디자인 토큰 (colors, spacing 등)
        │   └── index.ts
        │
        ├── Layout.tsx            # 레이아웃 컴포넌트
        └── index.ts              # 전체 UI export
```

---

## 라우팅 구조

| 경로                 | 페이지            | 설명                      |
| -------------------- | ----------------- | ------------------------- |
| `/login`             | LoginPage         | 로그인                    |
| `/signup`            | SignupPage        | 회원가입                  |
| `/contents`          | ContentsListPage  | 콘텐츠 목록 (기본 페이지) |
| `/contents/write`    | ContentsWritePage | 콘텐츠 작성               |
| `/contents/:id/edit` | ContentsEditPage  | 콘텐츠 수정               |
| `/alarm`             | AlarmListPage     | 알림 목록                 |
| `/alarm/write`       | AlarmWritePage    | 알림 작성                 |

---

## 주요 타입 정의

### 콘텐츠

```typescript
type ContentStatus = 'public' | 'private';
type PublishStatus = 'draft' | 'published' | 'scheduled';

interface Content {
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
```

### 알림

```typescript
type SendStatus = 'pending' | 'sent' | 'failed';
type TargetType = 'all' | 'follower' | 'member';

interface Notification {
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
```

---

## 시작하기

### 설치

```bash
yarn install
```

### 개발 서버 실행

```bash
yarn dev
```

### 빌드

```bash
yarn build
```

### 린트

```bash
yarn lint
```

---

## 카테고리 옵션

콘텐츠 작성 시 선택 가능한 카테고리:

| 값                  | 라벨     |
| ------------------- | -------- |
| secondaryBattery    | 2차전지  |
| macroEconomics      | 거시경제 |
| economicTheory      | 경제원론 |
| domesticStock       | 국내주식 |
| companyAnalysis     | 기업분석 |
| safeAsset           | 안전자산 |
| cryptoCurrency      | 암호화폐 |
| investmentTech      | 재테크   |
| realty              | 부동산   |
| investmentTechnique | 투자기법 |
| foreignStock        | 해외주식 |
