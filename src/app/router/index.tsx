import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ReactNode } from 'react';
import { useAuth } from '@/entities/user/hooks';
import { getAccessToken } from '@/shared/utils';
import {
  LoginPage,
  SignupPage,
  ContentsListPage,
  ContentsWritePage,
  ContentsEditPage,
  AlarmListPage,
  AlarmWritePage,
  NotFoundPage,
} from '@/pages';
import Layout from '@/shared/ui/Layout';

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();

  // Jotai atomWithStorage hydration 전에도 localStorage 직접 체크
  const hasToken = isAuthenticated || !!getAccessToken();

  if (!hasToken) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected routes with Header */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/contents" replace />} />
          <Route path="/contents" element={<ContentsListPage />} />
          <Route path="/alarm" element={<AlarmListPage />} />
        </Route>

        {/* Protected routes without Header */}
        <Route
          element={
            <ProtectedRoute>
              <Outlet />
            </ProtectedRoute>
          }
        >
          <Route path="/contents/write" element={<ContentsWritePage />} />
          <Route path="/contents/:id/edit" element={<ContentsEditPage />} />
          <Route path="/alarm/write" element={<AlarmWritePage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
