import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import TippyButton from './TippyButton';
import TippyInput from './TippyInput';
import { Creator } from '@/types';
import { useTip } from '@/contexts/TipContext';
import { useWallet } from '@/contexts/WalletContext';
import { formatAddress } from '@/utils/format';

interface TipWidgetProps {
  creator: Creator;
  onSuccess?: () => void;
  className?: string;
}

const TipWidget: React.FC<TipWidgetProps> = ({
  creator,
  onSuccess,
  className,
}) => {
  const { sendTip, isProcessing, error: tipError } = useTip();
  const { isConnected, connect, isConnecting } = useWallet();
  
  const [amount, setAmount] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setError(null);
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  };

  const handleSelectAmount = (selectedAmount: string) => {
    setAmount(selectedAmount);
    setError(null);
  };

  const handleSubmit = async () => {
    // Validate amount
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      const result = await sendTip(creator, amount, message);
      
      if (result) {
        setSuccess(true);
        setAmount('');
        setMessage('');
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      console.error('Error sending tip:', err);
    }
  };

  if (success) {
    return (
      <Card className={className}>
        <CardContent className="pt-6 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
          <p className="text-muted-foreground mb-4">
            Your tip has been sent to {creator.displayName}
          </p>
          <TippyButton
            onClick={() => setSuccess(false)}
            variant="secondary"
          >
            Send Another Tip
          </TippyButton>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center">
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
        {creator.widgetConfig.message && (
          <p className="text-sm mt-2">{creator.widgetConfig.message}</p>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {creator.widgetConfig.defaultAmounts.map((defaultAmount) => (
            <TippyButton
              key={defaultAmount}
              variant="secondary"
              size="sm"
              onClick={() => handleSelectAmount(defaultAmount)}
              amount={defaultAmount}
            >
              Tip
            </TippyButton>
          ))}
        </div>
        
        <TippyInput
          label="Custom Amount (ETH)"
          variant="amount"
          placeholder="0.01"
          value={amount}
          onChange={handleAmountChange}
          error={error || undefined}
        />
        
        <TippyInput
          label="Message (optional)"
          placeholder="Add a message..."
          value={message}
          onChange={handleMessageChange}
        />
      </CardContent>
      
      <CardFooter className="bg-muted/20 pt-3">
        {isConnected ? (
          <TippyButton
            onClick={handleSubmit}
            className="w-full"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Send Tip'}
          </TippyButton>
        ) : (
          <TippyButton
            onClick={connect}
            className="w-full"
            disabled={isConnecting}
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet to Tip'}
          </TippyButton>
        )}
      </CardFooter>
      
      {tipError && (
        <div className="px-6 pb-4 text-sm text-destructive">
          {tipError}
        </div>
      )}
    </Card>
  );
};

export default TipWidget;

