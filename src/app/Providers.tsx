import { ReactNode, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createStore, Provider as JotaiProvider } from 'jotai';
import { GlobalStyles } from '@/shared/ui';

const QUERY_STALE_TIME = 5 * 60 * 1000; // 5분
const QUERY_GC_TIME = 5 * 60 * 1000; // 5분

// Jotai store
const appStore = createStore();

// React Query client options
const queryClientOptions = {
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: QUERY_STALE_TIME,
      gcTime: QUERY_GC_TIME,
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: (error: unknown) => {
        console.error('Mutation error:', error);
      },
    },
  },
};

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const queryClient = useMemo(() => new QueryClient(queryClientOptions), []);

  return (
    <QueryClientProvider client={queryClient}>
      <JotaiProvider store={appStore}>
        <GlobalStyles />
        {children}
      </JotaiProvider>
    </QueryClientProvider>
  );
}
