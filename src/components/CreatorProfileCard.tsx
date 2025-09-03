import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import TippyButton from './TippyButton';
import { Creator } from '@/types';
import { formatAddress, formatEth, formatRelativeTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface CreatorProfileCardProps {
  creator: Creator;
  totalTips?: string;
  tipCount?: number;
  variant?: 'full' | 'compact';
  onTip?: () => void;
  className?: string;
}

const CreatorProfileCard: React.FC<CreatorProfileCardProps> = ({
  creator,
  totalTips = '0',
  tipCount = 0,
  variant = 'full',
  onTip,
  className,
}) => {
  const isCompact = variant === 'compact';
  
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className={cn(
        'pb-2',
        isCompact && 'p-4'
      )}>
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center">
            {creator.displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {creator.displayName}
            </h3>
            <p className="text-xs text-muted-foreground">
              {formatAddress(creator.walletAddress)}
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className={cn(
        'space-y-4',
        isCompact && 'p-4 pt-0'
      )}>
        {creator.widgetConfig.message && !isCompact && (
          <p className="text-sm italic">"{creator.widgetConfig.message}"</p>
        )}
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 p-3 rounded-md">
            <p className="text-xs text-muted-foreground">Total Tips</p>
            <p className="text-lg font-semibold font-mono">{formatEth(totalTips)} ETH</p>
          </div>
          <div className="bg-muted/30 p-3 rounded-md">
            <p className="text-xs text-muted-foreground">Supporters</p>
            <p className="text-lg font-semibold">{tipCount}</p>
          </div>
        </div>
        
        {!isCompact && (
          <div className="text-xs text-muted-foreground">
            <p>Joined {formatRelativeTime(creator.createdAt)}</p>
          </div>
        )}
      </CardContent>
      
      {onTip && (
        <CardFooter className={cn(
          'bg-muted/20 pt-3',
          isCompact && 'p-4 pt-0'
        )}>
          <TippyButton
            onClick={onTip}
            className="w-full"
          >
            Send Tip
          </TippyButton>
        </CardFooter>
      )}
    </Card>
  );
};

export default CreatorProfileCard;

