import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useWallet } from './WalletContext';
import { useContract } from '@/hooks/useContract';
import { Creator, Tip } from '@/types';

interface TipContextType {
  isProcessing: boolean;
  error: string | null;
  sendTip: (creator: Creator, amount: string, message: string) => Promise<boolean>;
}

const TipContext = createContext<TipContextType>({
  isProcessing: false,
  error: null,
  sendTip: async () => false,
});

export const useTip = () => useContext(TipContext);

interface TipProviderProps {
  children: ReactNode;
}

export const TipProvider: React.FC<TipProviderProps> = ({ children }) => {
  const { address, isConnected } = useWallet();
  const { sendTip: contractSendTip } = useContract();
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendTip = async (
    creator: Creator,
    amount: string,
    message: string
  ): Promise<boolean> => {
    if (!isConnected || !address) {
      setError('Please connect your wallet first');
      return false;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      // In a real app, we would call the contract
      // For now, we'll simulate success and store in localStorage
      const txHash = await contractSendTip(creator.walletAddress, amount, message);
      
      if (txHash) {
        // Create a new tip record
        const newTip: Tip = {
          tipId: `tip-${Date.now()}`,
          creatorId: creator.creatorId,
          tipperId: address,
          amount,
          message,
          transactionHash: txHash,
          timestamp: Math.floor(Date.now() / 1000),
        };
        
        // Store in localStorage for demo purposes
        const storedTips = localStorage.getItem(`tips-${creator.creatorId}`);
        const tips = storedTips ? JSON.parse(storedTips) as Tip[] : [];
        tips.push(newTip);
        localStorage.setItem(`tips-${creator.creatorId}`, JSON.stringify(tips));
        
        return true;
      }
      
      return false;
    } catch (err: any) {
      console.error('Error sending tip:', err);
      setError(err.message || 'Failed to send tip');
      return false;
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <TipContext.Provider
      value={{
        isProcessing,
        error,
        sendTip,
      }}
    >
      {children}
    </TipContext.Provider>
  );
};

