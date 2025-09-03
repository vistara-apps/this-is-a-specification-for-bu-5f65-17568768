import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import LeaderboardEntry from './LeaderboardEntry';
import { LeaderboardEntry as LeaderboardEntryType } from '@/types';
import { formatEth } from '@/utils/format';

interface LeaderboardProps {
  creatorId?: string;
  className?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({
  creatorId,
  className,
}) => {
  const [entries, setEntries] = useState<LeaderboardEntryType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [timeframe, setTimeframe] = useState<'all' | 'month' | 'week'>('all');
  
  useEffect(() => {
    fetchLeaderboardData();
  }, [creatorId, timeframe]);
  
  const fetchLeaderboardData = async () => {
    setIsLoading(true);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate with mock data
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate mock data
      const mockEntries: LeaderboardEntryType[] = Array.from({ length: 10 }, (_, i) => ({
        walletAddress: `0x${Math.random().toString(36).substring(2, 10)}...`,
        displayName: `Tipper ${i + 1}`,
        totalAmount: (Math.random() * (i === 0 ? 1 : 0.5)).toFixed(4),
        tipCount: Math.floor(Math.random() * 10) + 1,
        lastTipTimestamp: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 604800),
      }));
      
      // Sort by total amount
      mockEntries.sort((a, b) => parseFloat(b.totalAmount) - parseFloat(a.totalAmount));
      
      setEntries(mockEntries);
    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Calculate total amount tipped
  const totalTipped = entries.reduce((sum, entry) => {
    return sum + parseFloat(entry.totalAmount);
  }, 0);

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Leaderboard</h3>
          <span className="text-sm font-medium">
            Total: {formatEth(totalTipped.toString())} ETH
          </span>
        </div>
        
        <Tabs 
          defaultValue="all" 
          value={timeframe}
          onValueChange={(value) => setTimeframe(value as 'all' | 'month' | 'week')}
          className="mt-2"
        >
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">All Time</TabsTrigger>
            <TabsTrigger value="month" className="flex-1">This Month</TabsTrigger>
            <TabsTrigger value="week" className="flex-1">This Week</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      
      <CardContent className="pt-0">
        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            Loading leaderboard...
          </div>
        ) : entries.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            No tips yet. Be the first to tip!
          </div>
        ) : (
          <div className="divide-y">
            {entries.map((entry, index) => (
              <LeaderboardEntry
                key={entry.walletAddress}
                entry={entry}
                rank={index + 1}
                variant="ranked"
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Leaderboard;

