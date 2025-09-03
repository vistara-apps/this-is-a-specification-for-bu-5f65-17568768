import React from 'react';
import { LeaderboardEntry as LeaderboardEntryType } from '@/types';
import { formatAddress, formatEth, formatRelativeTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface LeaderboardEntryProps {
  entry: LeaderboardEntryType;
  rank: number;
  variant?: 'ranked' | 'unranked';
  className?: string;
}

const LeaderboardEntry: React.FC<LeaderboardEntryProps> = ({
  entry,
  rank,
  variant = 'ranked',
  className,
}) => {
  const isRanked = variant === 'ranked';
  
  // Determine badge color based on rank
  const getBadgeColor = () => {
    if (!isRanked) return 'bg-muted text-muted-foreground';
    
    switch (rank) {
      case 1:
        return 'bg-yellow-500 text-yellow-950';
      case 2:
        return 'bg-gray-300 text-gray-800';
      case 3:
        return 'bg-amber-700 text-amber-50';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className={cn(
      'flex items-center p-3 rounded-md hover:bg-muted/50 transition-colors',
      className
    )}>
      {isRanked && (
        <div className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm mr-3',
          getBadgeColor()
        )}>
          {rank}
        </div>
      )}
      
      <div className="flex-grow min-w-0">
        <div className="flex justify-between items-baseline">
          <h4 className="font-medium truncate">
            {entry.displayName || formatAddress(entry.walletAddress)}
          </h4>
          <span className="font-mono font-medium text-sm ml-2">
            {formatEth(entry.totalAmount)} ETH
          </span>
        </div>
        
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{entry.tipCount} tip{entry.tipCount !== 1 ? 's' : ''}</span>
          <span>Last tip {formatRelativeTime(entry.lastTipTimestamp)}</span>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardEntry;

