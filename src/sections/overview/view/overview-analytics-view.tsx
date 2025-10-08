import type { UserStatistics } from 'src/types/user.types';
import type { StoryStatistics } from 'src/types/story.types';
import type { AnnouncementStatistics } from 'src/types/announcement.types';

import { useState, useEffect } from 'react';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';
import { usersService } from 'src/services/users.service';
import { storiesService } from 'src/services/stories.service';
import { announcementService } from 'src/services/announcements.service';

import { UserStatisticsWidget } from '../user-statistics-widget';
import { AnalyticsWidgetSummary } from '../analytics-widget-summary';

// ----------------------------------------------------------------------

export function OverviewAnalyticsView() {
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

  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        Hi, Welcome back 👋
      </Typography>

      <Grid container spacing={3}>
        {/* Top Row - Small Summary Cards */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="Total Users"
            percent={2.6}
            total={userStats?.totalUsers || 0}
            icon={<img alt="Total Users" src="/assets/icons/glass/ic-glass-users.svg" />}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [22, 8, 35, 50, 82, 84, 77, userStats?.totalUsers || 0],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="Total Stories"
            percent={
              storyStats?.activeStories
                ? (storyStats.activeStories / storyStats.totalStories) * 100
                : 0
            }
            total={storyStats?.totalStories || 0}
            color="secondary"
            icon={<img alt="Total Stories" src="/assets/icons/glass/ic-glass-bag.svg" />}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [56, 47, 40, 62, 73, 30, 23, storyStats?.totalStories || 0],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="Premium Users"
            percent={
              userStats?.premiumUsers ? (userStats.premiumUsers / userStats.totalUsers) * 100 : 0
            }
            total={userStats?.premiumUsers || 0}
            color="warning"
            icon={<img alt="Premium Users" src="/assets/icons/glass/ic-glass-buy.svg" />}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [40, 70, 75, 70, 50, 28, 7, userStats?.premiumUsers || 0],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="Announcements"
            percent={
              announcementStats?.active
                ? (announcementStats.active / announcementStats.total) * 100
                : 0
            }
            total={announcementStats?.total || 0}
            color="error"
            icon={<img alt="Announcements" src="/assets/icons/glass/ic-glass-message.svg" />}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [30, 25, 36, 30, 45, 35, 64, announcementStats?.total || 0],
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
