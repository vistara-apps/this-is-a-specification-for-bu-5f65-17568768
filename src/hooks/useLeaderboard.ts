import { useState, useEffect } from 'react';
import { LeaderboardEntry } from '@/types';

type TimeFrame = 'all' | 'month' | 'week';

export function useLeaderboard(creatorId?: string) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [timeframe, setTimeframe] = useState<TimeFrame>('all');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLeaderboard();
  }, [creatorId, timeframe]);

  const fetchLeaderboard = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate with mock data
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate mock leaderboard entries
      const mockEntries: LeaderboardEntry[] = Array.from({ length: 10 }, (_, i) => ({
        walletAddress: `0x${Math.random().toString(36).substring(2, 10)}`,
        displayName: `Tipper ${i + 1}`,
        totalAmount: (Math.random() * (i === 0 ? 1 : 0.5)).toFixed(4),
        tipCount: Math.floor(Math.random() * 10) + 1,
        lastTipTimestamp: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 604800),
      }));
      
      // Sort by total amount
      mockEntries.sort((a, b) => parseFloat(b.totalAmount) - parseFloat(a.totalAmount));
      
      // Filter based on timeframe
      const now = Math.floor(Date.now() / 1000);
      const filteredEntries = mockEntries.filter(entry => {
        if (timeframe === 'all') return true;
        if (timeframe === 'month') return now - entry.lastTipTimestamp < 2592000; // 30 days
        if (timeframe === 'week') return now - entry.lastTipTimestamp < 604800; // 7 days
        return true;
      });
      
      setEntries(filteredEntries);
    } catch (err) {
      console.error('Error fetching leaderboard:', err);
      setError('Failed to load leaderboard');
    } finally {
      setIsLoading(false);
    }
  };

  const changeTimeframe = (newTimeframe: TimeFrame) => {
    setTimeframe(newTimeframe);
  };

  return {
    entries,
    timeframe,
    isLoading,
    error,
    fetchLeaderboard,
    changeTimeframe,
  };
}

