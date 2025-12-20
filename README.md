
# US Alliance 금융 콘텐츠 발행 서비스

어스얼라이언스의 금융 콘텐츠 발행 서비스 어드민 페이지입니다.

---

## 주요 기능

### 콘텐츠 관리

- **콘텐츠 작성/수정/삭제**: 금융 콘텐츠 CRUD
- **임시저장**: localStorage 기반 자동 임시저장, 이어쓰기 지원
- **발행 옵션**: 공개/비공개/예약발행 선택
- **예약 발행**: 날짜/시간 지정하여 예약 공개
- **카테고리 필터링**: 상태(공개/비공개) 및 카테고리별 필터
- **푸시알림 연동**: 콘텐츠 목록에서 바로 푸시알림 발송

### 알림 관리

- **알림 작성**: 푸시 알림 제목 및 내용 작성
- **대상자 선택**: 전체/팔로워/멤버십 대상 지정
- **예약 발송**: 날짜/시간 지정하여 예약 발송
- **발송 상태 관리**: 발송/미발송/실패 상태 추적

### 인증

- **로그인/회원가입**: 이메일 기반 인증
- **토큰 자동 갱신**: Access Token 만료 시 Refresh Token으로 자동 갱신
- **Protected Route**: 인증되지 않은 사용자 접근 차단

---

## 기술 스택

| 분류         | 기술                         | 선택 이유                                                    |
| ------------ | ---------------------------- | ------------------------------------------------------------ |
| Framework    | React 18 + TypeScript + Vite | 타입 안정성, 빠른 HMR                                        |
| Styling      | Emotion (CSS-in-JS)          | css prop으로 조건부 스타일링 용이, TypeScript 친화적         |
| Server State | TanStack Query               | 캐싱, 자동 리페칭, optimistic update 등 서버 상태 관리 최적화 |
| Client State | Jotai (atomWithStorage)      | 간결한 API, localStorage 영속성 내장, React Concurrent 호환  |
| Form         | React Hook Form + Zod        | 비제어 컴포넌트로 리렌더링 최소화, 스키마 기반 타입 추론     |
| Routing      | React Router v6              | 중첩 라우팅, Protected Route 구현 용이                       |
| HTTP Client  | Axios                        | 인터셉터로 토큰 관리, 에러 핸들링 중앙화                     |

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

// Response interceptor - 401 처리 및 토큰 갱신
defaultAxios.interceptors.response.use(
  (res) => res.data,
  async (error) => {
    if (error.response?.status === 401 && !originalRequest._retry) {
      // 동시 요청 처리를 위한 큐잉
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        });
      }
      // Refresh Token으로 Access Token 갱신
      const newToken = await refreshAccessToken();
      processQueue(null, newToken);
      return defaultAxios(originalRequest);
    }
    return Promise.reject(error);
  }
);
```

---

## 기술적 도전

### 토큰 갱신 시 동시 요청 처리

**문제**: 여러 API 요청이 동시에 401 응답을 받으면 각각 토큰 갱신을 시도하여 중복 갱신 발생

**해결**: 큐잉 패턴 적용

```typescript
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: Error | null, token: string | null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};
```

- 첫 번째 401 요청만 토큰 갱신 실행
- 나머지 요청은 큐에 대기 후 갱신 완료 시 일괄 재시도

### Jotai atomWithStorage Hydration

**문제**: SSR/CSR 전환 시 localStorage와 atom 값 불일치

**해결**: ProtectedRoute에서 이중 체크

```typescript
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();
  // Jotai hydration 전에도 localStorage 직접 체크
  const hasToken = isAuthenticated || !!getAccessToken();

  if (!hasToken) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
```

### 발행 옵션 모달 복합 검증

**문제**: 예약발행 선택 시에만 날짜/시간 필수, 알림 발송 시에만 알림 제목 필수 등 조건부 검증 필요

**해결**: Zod refine 체이닝

```typescript
export const publishOptionSchema = z
  .object({
    status: z.enum(['public', 'private', 'scheduled']),
    scheduledDate: z.string().optional(),
    sendNotification: z.enum(['send', 'skip']),
    notificationTitle: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.status === 'scheduled') {
        return !!data.scheduledDate && !!data.scheduledTime;
      }
      return true;
    },
    { message: '예약 발행 시 날짜와 시간을 입력해주세요', path: ['scheduledDate'] }
  )
  .refine(
    (data) => {
      if (data.sendNotification === 'send' && !data.useContentTitle) {
        return !!data.notificationTitle?.trim();
      }
      return true;
    },
    { message: '알림 내용을 입력해주세요', path: ['notificationTitle'] }
  );
```

---

## 디자인 시스템

### Atoms (기본 컴포넌트)

| 컴포넌트    | Props                                                                                          | 설명          |
| ----------- | ---------------------------------------------------------------------------------------------- | ------------- |
| Button      | variant(solid/outline/text), importance(primary/secondary/assistive), size(small/medium/large) | 버튼          |
| Input       | size, isError, label, errorMessage, showCounter, onReset                                       | 텍스트 입력   |
| Textarea    | isError, showCounter, maxLength                                                                | 멀티라인 입력 |
| Checkbox    | label, checked, onChange                                                                       | 체크박스      |
| RadioButton | label, name, value, checked                                                                    | 라디오 버튼   |
| Dropdown    | options, value, onChange, placeholder                                                          | 드롭다운 선택 |
| StatusBadge | status(public/private/scheduled/draft/sent/pending/failed)                                     | 상태 뱃지     |

### Molecules (조합 컴포넌트)

| 컴포넌트      | Props                                            | 설명               |
| ------------- | ------------------------------------------------ | ------------------ |
| Modal         | isOpen, onClose, title, children                 | 기본 모달          |
| ConfirmModal  | isOpen, onClose, onConfirm, message, isDestructive | 확인 모달          |
| Table         | columns, data, keyExtractor, onRowClick          | 데이터 테이블      |
| CheckboxLabel | label, checked, onChange                         | 라벨 포함 체크박스 |

### Organisms (복합 컴포넌트)

| 컴포넌트   | Props                                 | 설명                         |
| ---------- | ------------------------------------- | ---------------------------- |
| Header     | -                                     | GNB (로고, 네비게이션, 새글쓰기) |
| SubHeader  | title, showBackButton, actions        | 페이지 서브헤더              |
| Pagination | currentPage, totalPages, onPageChange | 페이지네이션                 |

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
│   │   │   ├── store/            # Jotai atoms (필터, 페이지네이션)
│   │   │   │   └── queryParams.ts
│   │   │   └── ui/
│   │   │       ├── ContentTable.tsx
│   │   │       ├── ContentFilters.tsx
│   │   │       └── ContentList.tsx
│   │   ├── create/
│   │   │   ├── api/              # 콘텐츠 생성 API
│   │   │   │   ├── index.ts
│   │   │   │   └── schema.ts     # Zod 검증 스키마
│   │   │   └── ui/
│   │   │       ├── ContentForm.tsx
│   │   │       ├── NewPostModal.tsx
│   │   │       └── index.ts
│   │   ├── update/
│   │   │   ├── api/
│   │   │   │   └── index.ts
│   │   │   └── ui/
│   │   │       └── ContentEditForm.tsx
│   │   └── shared/               # 콘텐츠 공통 컴포넌트
│   │       ├── api/
│   │       │   └── schema.ts     # 발행 옵션 스키마
│   │       └── ui/
│   │           ├── ContentFormBase.tsx
│   │           ├── ContentFormFields.tsx
│   │           └── PublishOptionModal.tsx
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
│   │   ├── types/
│   │   │   └── index.ts          # Content 타입, 상수 정의
│   │   └── schema/
│   │       └── contentSchema.ts  # 콘텐츠 폼 스키마
│   │
│   └── alarm/
│       └── types/
│           └── index.ts          # Notification 타입 정의
│
└── shared/                       # 공유 리소스
    ├── api/
    │   ├── client.ts             # Axios 인스턴스 + 인터셉터
    │   ├── auth.ts               # 토큰 갱신 로직
    │   └── index.ts
    │
    ├── constants/
    │   └── index.ts              # API_BASE_URL, DRAFT_STORAGE_KEY 등
    │
    ├── hooks/                    # 공통 커스텀 훅
    │   ├── useModal.ts           # 모달 상태 관리
    │   ├── useValueChange.ts     # Input 값 변경 및 리셋
    │   └── index.ts
    │
    ├── types/                    # 공통 타입 정의
    │   ├── axios.ts              # API 에러 타입
    │   ├── pagination.ts         # 페이지네이션 타입
    │   └── index.ts
    │
    ├── utils/                    # 유틸리티 함수
    │   ├── auth.ts               # getAccessToken, clearAuthStorage
    │   ├── date.ts               # 날짜/시간 포맷 함수
    │   └── index.ts
    │
    └── ui/                       # UI 컴포넌트 (Atomic Design)
        ├── @atoms/               # 기본 UI 컴포넌트
        │   ├── button/
        │   ├── input/
        │   ├── textarea/
        │   ├── checkbox/
        │   ├── radio-button/
        │   ├── dropdown/
        │   ├── status-badge/
        │   └── index.ts
        │
        ├── @molecules/           # 조합 UI 컴포넌트
        │   ├── modal/
        │   ├── confirm-modal/
        │   ├── table/
        │   ├── checkbox-label/
        │   └── index.ts
        │
        ├── @organisms/           # 복합 UI 컴포넌트
        │   ├── header/
        │   ├── sub-header/
        │   ├── pagination/
        │   └── index.ts
        │
        ├── theme/                # 테마 설정
        │   ├── GlobalStyles.tsx  # 글로벌 스타일
        │   ├── colors.ts         # 컬러 토큰
        │   └── index.ts
        │
        ├── Layout.tsx            # 레이아웃 컴포넌트
        └── index.ts              # 전체 UI export
```

---

## 라우팅 구조

| 경로                 | 페이지            | 인증 필요 | 설명                    |
| -------------------- | ----------------- | --------- | ----------------------- |
| `/login`             | LoginPage         | X         | 로그인                  |
| `/signup`            | SignupPage        | X         | 회원가입                |
| `/contents`          | ContentsListPage  | O         | 콘텐츠 목록 (기본 페이지) |
| `/contents/write`    | ContentsWritePage | O         | 콘텐츠 작성             |
| `/contents/:id/edit` | ContentsEditPage  | O         | 콘텐츠 수정             |
| `/alarm`             | AlarmListPage     | O         | 알림 목록               |
| `/alarm/write`       | AlarmWritePage    | O         | 알림 작성               |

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

### 테스트 계정

| 항목     | 값             |
| -------- | -------------- |
| 이메일   | test@test.com  |
| 비밀번호 | 11111111       |

### 환경 설정

```bash
# .env 파일 생성 (선택사항 - 기본값 사용 시 불필요)
VITE_API_BASE_URL=http://fe-assignment-api.us-insight.com/api/v1
```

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
