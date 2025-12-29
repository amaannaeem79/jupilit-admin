import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard';

import { ProtectedRoute } from './components/protected-route';

// ----------------------------------------------------------------------

export const DashboardPage = lazy(() => import('src/pages/dashboard'));
export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

// Custom Jupilit pages
export const StoriesPage = lazy(() => import('src/pages/stories/stories'));
export const StoryBatchOrderPage = lazy(() => import('src/pages/stories/story-batch-order'));
export const AnnouncementsPage = lazy(() => import('src/pages/announcements/announcements'));
export const AnnouncementDetailPage = lazy(
  () => import('src/pages/announcements/announcement-detail')
);
export const UsersManagementPage = lazy(() => import('src/pages/users/users'));
export const NotificationsPage = lazy(() => import('src/pages/notifications/notifications'));
export const AchievementsListPage = lazy(
  () => import('src/pages/achievements/achievements-list-page')
);
export const AchievementFormPage = lazy(
  () => import('src/pages/achievements/achievement-form-page')
);

const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <Suspense fallback={renderFallback()}>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'stories', element: <StoriesPage /> },
      { path: 'stories/batch-order', element: <StoryBatchOrderPage /> },
      { path: 'achievements', element: <AchievementsListPage /> },
      { path: 'achievements/new', element: <AchievementFormPage /> },
      { path: 'achievements/:id/edit', element: <AchievementFormPage /> },
      { path: 'announcements', element: <AnnouncementsPage /> },
      { path: 'announcements/:id', element: <AnnouncementDetailPage /> },
      { path: 'users', element: <UsersManagementPage /> },
      { path: 'notifications', element: <NotificationsPage /> },
    ],
  },
  {
    path: 'sign-in',
    element: (
      <AuthLayout>
        <SignInPage />
      </AuthLayout>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];
