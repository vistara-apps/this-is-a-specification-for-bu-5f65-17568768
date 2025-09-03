import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import TipReceipt from './TipReceipt';
import { Tip } from '@/types';
import { formatEth } from '@/utils/format';

interface TipActivityDashboardProps {
  creatorId: string;
  className?: string;
}

const TipActivityDashboard: React.FC<TipActivityDashboardProps> = ({
  creatorId,
  className,
}) => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [view, setView] = useState<'recent' | 'top'>('recent');
  
  useEffect(() => {
    fetchTips();
  }, [creatorId]);
  
  const fetchTips = async () => {
    setIsLoading(true);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll check localStorage
      const storedTips = localStorage.getItem(`tips-${creatorId}`);
      
      if (storedTips) {
        const parsedTips = JSON.parse(storedTips) as Tip[];
        setTips(parsedTips);
      } else {
        // Generate mock data if no tips exist
        const mockTips: Tip[] = Array.from({ length: 5 }, (_, i) => ({
          tipId: `tip-${i}`,
          creatorId,
          tipperId: `0x${Math.random().toString(36).substring(2, 10)}`,
          amount: (Math.random() * 0.1).toFixed(4),
          message: i % 2 === 0 ? `This is a mock tip message #${i+1}` : '',
          transactionHash: `0x${Math.random().toString(36).substring(2, 10)}`,
          timestamp: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 604800),
        }));
        
        setTips(mockTips);
      }
    } catch (error) {
      console.error('Error fetching tips:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Calculate total amount received
  const totalReceived = tips.reduce((sum, tip) => {
    return sum + parseFloat(tip.amount);
  }, 0);
  
  // Sort tips based on view
  const sortedTips = [...tips].sort((a, b) => {
    if (view === 'recent') {
      return b.timestamp - a.timestamp;
    } else {
      return parseFloat(b.amount) - parseFloat(a.amount);
    }
  });

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Tip Activity</h3>
          <span className="text-sm font-medium">
            Total: {formatEth(totalReceived.toString())} ETH
          </span>
        </div>
        
        <Tabs 
          defaultValue="recent" 
          value={view}
          onValueChange={(value) => setView(value as 'recent' | 'top')}
          className="mt-2"
        >
          <TabsList className="w-full">
            <TabsTrigger value="recent" className="flex-1">Recent Tips</TabsTrigger>
            <TabsTrigger value="top" className="flex-1">Top Tips</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      
      <CardContent className="pt-0">
        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            Loading tip activity...
          </div>
        ) : sortedTips.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            No tips received yet.
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            {sortedTips.map((tip) => (
              <TipReceipt
                key={tip.tipId}
                tip={tip}
                variant="withMessage"
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TipActivityDashboard;

