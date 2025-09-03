import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Tip } from '@/types';
import { formatAddress, formatEth, formatRelativeTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface TipReceiptProps {
  tip: Tip;
  creatorName?: string;
  tipperName?: string;
  variant?: 'basic' | 'withMessage';
  className?: string;
}

const TipReceipt: React.FC<TipReceiptProps> = ({
  tip,
  creatorName,
  tipperName,
  variant = 'basic',
  className,
}) => {
  const showMessage = variant === 'withMessage' && tip.message;

  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">Tip Receipt</h3>
            <p className="text-xs text-muted-foreground">
              {formatRelativeTime(tip.timestamp)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-mono font-semibold">
              {formatEth(tip.amount)} ETH
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">From</p>
            <p className="font-medium">
              {tipperName || formatAddress(tip.tipperId)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">To</p>
            <p className="font-medium">
              {creatorName || formatAddress(tip.creatorId)}
            </p>
          </div>
        </div>
        
        {showMessage && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground mb-1">Message</p>
            <p className="text-sm italic">"{tip.message}"</p>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="bg-muted/20 text-xs">
        <a 
          href={`https://basescan.org/tx/${tip.transactionHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          View on BaseScan
        </a>
      </CardFooter>
    </Card>
  );
};

export default TipReceipt;

