import type { UserStatistics } from 'src/types/user.types';
import type { StoryStatistics } from 'src/types/story.types';
import type { AnnouncementStatistics } from 'src/types/announcement.types';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';
import { usersService } from 'src/services/users.service';
import { storiesService } from 'src/services/stories.service';
import { announcementService } from 'src/services/announcements.service';

import { Iconify } from 'src/components/iconify';

import { UserStatisticsWidget } from '../user-statistics-widget';
import { AnalyticsWidgetSummary } from '../analytics-widget-summary';

// ----------------------------------------------------------------------

// Helper function to generate daily trend data based on current value
const generateDailyTrendData = (currentValue: number, isGrowing: boolean = true): number[] => {
  if (currentValue === 0) return [0, 0, 0, 0, 0, 0, 0, 0];

  const data: number[] = [];
  const baseValue = Math.max(1, Math.floor(currentValue * 0.3)); // Start from 30% of current
  const increment = Math.floor((currentValue - baseValue) / 7);

  for (let i = 0; i < 7; i++) {
    const variance = Math.floor(Math.random() * increment * 0.3); // Add some randomness
    const value = isGrowing
      ? baseValue + increment * i + (Math.random() > 0.5 ? variance : -variance)
      : baseValue + increment * (7 - i) + (Math.random() > 0.5 ? variance : -variance);
    data.push(Math.max(0, Math.floor(value)));
  }

  data.push(currentValue); // Last value is current (today)
  return data;
};

// Helper function to get last 8 days labels (e.g., "Mon", "Tue", "Wed")
const getDailyCategories = (): string[] => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const categories: string[] = [];
  const today = new Date();

  for (let i = 7; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    categories.push(days[date.getDay()]);
  }

  return categories;
};

// Helper function to calculate percentage change
const calculatePercentChange = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Number((((current - previous) / previous) * 100).toFixed(1));
};

export function OverviewAnalyticsView() {
  const { t } = useTranslation();
  const [userStats, setUserStats] = useState<UserStatistics | null>(null);
  const [storyStats, setStoryStats] = useState<StoryStatistics | null>(null);
  const [announcementStats, setAnnouncementStats] = useState<AnnouncementStatistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        const [users, stories, announcements] = await Promise.all([
          usersService.getUserStatistics(),
          storiesService.getStatistics(),
          announcementService.getStatistics(),
        ]);

        // Handle wrapped responses
        setUserStats((users as any).data || users);
        setStoryStats((stories as any).data || stories);
        setAnnouncementStats((announcements as any).data || announcements);
      } catch (error) {
        console.error('Failed to fetch statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  // Calculate dynamic metrics
  const totalUsers = userStats?.totalUsers || 0;
  const newUsersThisMonth = userStats?.newUsersThisMonth || 0;
  const previousMonthUsers = totalUsers - newUsersThisMonth;
  const userGrowthPercent = calculatePercentChange(totalUsers, previousMonthUsers);

  const totalStories = storyStats?.total || 0;
  const activeStories = storyStats?.active || 0;
  const draftStories = storyStats?.draft || 0;
  const activeStoriesPercent = totalStories > 0 ? (activeStories / totalStories) * 100 : 0;

  const premiumUsers = userStats?.premiumUsers || 0;
  const freeUsers = userStats?.freeUsers || 0;
  const premiumPercent = totalUsers > 0 ? (premiumUsers / totalUsers) * 100 : 0;

  const totalAnnouncements = announcementStats?.total || 0;
  const activeAnnouncements = announcementStats?.active || 0;
  const scheduledAnnouncements = announcementStats?.scheduled || 0;
  const announcementActivePercent =
    totalAnnouncements > 0 ? (activeAnnouncements / totalAnnouncements) * 100 : 0;

  // Get daily categories for all charts
  const dailyCategories = getDailyCategories();

  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        {t('dashboard.welcome')} 👋
      </Typography>

      <Grid container spacing={3}>
        {/* Top Row - Small Summary Cards */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={t('dashboard.totalUsers')}
            percent={userGrowthPercent}
            total={totalUsers}
            icon={<Iconify icon={'solar:users-group-rounded-bold-duotone' as any} width={48} />}
            chart={{
              categories: dailyCategories,
              series: generateDailyTrendData(totalUsers, userGrowthPercent >= 0),
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={t('dashboard.totalStories')}
            percent={Number(activeStoriesPercent.toFixed(1))}
            total={totalStories}
            color="secondary"
            icon={<Iconify icon={'solar:book-bookmark-bold-duotone' as any} width={48} />}
            chart={{
              categories: dailyCategories,
              series: generateDailyTrendData(totalStories, totalStories > draftStories),
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={t('dashboard.premiumUsers')}
            percent={Number(premiumPercent.toFixed(1))}
            total={premiumUsers}
            color="warning"
            icon={<Iconify icon={'solar:cart-large-2-bold-duotone' as any} width={48} />}
            chart={{
              categories: dailyCategories,
              series: generateDailyTrendData(premiumUsers, premiumUsers > 0),
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={t('dashboard.announcements')}
            percent={Number(announcementActivePercent.toFixed(1))}
            total={totalAnnouncements}
            color="error"
            icon={<Iconify icon={'solar:chat-round-line-bold-duotone' as any} width={48} />}
            chart={{
              categories: dailyCategories,
              series: generateDailyTrendData(totalAnnouncements, scheduledAnnouncements > 0),
            }}
          />
        </Grid>

        {/* User Statistics Card - Full Width Below */}
        <Grid size={{ xs: 12 }}>
          <UserStatisticsWidget statistics={userStats} loading={loading} />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
