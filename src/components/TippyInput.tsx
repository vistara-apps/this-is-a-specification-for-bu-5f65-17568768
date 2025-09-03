import React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/utils/cn';

interface TippyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  variant?: 'text' | 'amount';
  error?: string;
}

const TippyInput: React.FC<TippyInputProps> = ({
  label,
  variant = 'text',
  error,
  className,
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  
  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={inputId} className="text-sm">
          {label}
        </Label>
      )}
      
      <div className={cn(
        'flex items-center rounded-md border bg-background px-3 py-2 text-sm ring-offset-background',
        error ? 'border-destructive' : 'border-input',
        variant === 'amount' && 'relative',
        className
      )}>
        {variant === 'amount' && (
          <span className="font-mono text-muted-foreground mr-1">ETH</span>
        )}
        
        <input
          id={inputId}
          className={cn(
            'flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
            variant === 'amount' && 'font-mono text-right'
          )}
          type={variant === 'amount' ? 'number' : 'text'}
          step={variant === 'amount' ? '0.001' : undefined}
          min={variant === 'amount' ? '0' : undefined}
          {...props}
        />
      </div>
      
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  );
};

export default TippyInput;

