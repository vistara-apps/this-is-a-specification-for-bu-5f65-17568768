import React from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/utils/cn';

interface TippyButtonProps extends ButtonProps {
  amount?: string;
}

const TippyButton: React.FC<TippyButtonProps> = ({
  children,
  className,
  variant = 'default',
  size = 'default',
  amount,
  ...props
}) => {
  return (
    <Button
      className={cn(
        'font-medium',
        amount && 'flex items-center gap-1',
        className
      )}
      variant={variant}
      size={size}
      {...props}
    >
      {children}
      {amount && (
        <span className="font-mono font-medium">
          {amount} ETH
        </span>
      )}
    </Button>
  );
};

export default TippyButton;

