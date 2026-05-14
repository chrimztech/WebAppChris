import { useState, useEffect, useCallback } from 'react';
import { analyticsApi } from '@/services/api';
import { toast } from 'sonner';

interface DashboardStats {
  totalUsers?: number;
  totalViews?: number;
  totalLikes?: number;
  totalSales?: number;
  totalRevenue?: number;
  pendingCommissions?: number;
  activeCommissions?: number;
  completedCommissions?: number;
  totalArtists?: number;
  totalCustomers?: number;
  newUsersToday?: number;
  transactionsToday?: number;
  platformRevenue?: number;
  activeDisputes?: number;
  subscriptionStats?: any;
}

export function useDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyticsApi.getAdminStats();
      if (response.success && response.data) {
        setStats(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch admin stats');
      }
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to fetch dashboard stats');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchArtistStats = useCallback(async (artistId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyticsApi.getArtistStats(artistId);
      if (response.success && response.data) {
        setStats(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch artist stats');
      }
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to fetch artist stats');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    stats,
    isLoading,
    error,
    fetchAdminStats,
    fetchArtistStats,
  };
}

export default useDashboard;
