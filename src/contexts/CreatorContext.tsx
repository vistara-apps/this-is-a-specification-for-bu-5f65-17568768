import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWallet } from './WalletContext';
import { useContract } from '@/hooks/useContract';
import { Creator, Tip, WidgetConfig } from '@/types';

interface CreatorContextType {
  creator: Creator | null;
  isCreator: boolean;
  isLoading: boolean;
  error: string | null;
  tips: Tip[];
  totalTips: string;
  widgetConfig: WidgetConfig | null;
  registerAsCreator: (displayName: string, config?: Partial<WidgetConfig>) => Promise<boolean>;
  updateCreatorProfile: (displayName: string) => Promise<boolean>;
  updateWidgetConfig: (config: WidgetConfig) => Promise<boolean>;
  fetchCreatorTips: () => Promise<void>;
}

const CreatorContext = createContext<CreatorContextType>({
  creator: null,
  isCreator: false,
  isLoading: false,
  error: null,
  tips: [],
  totalTips: '0',
  widgetConfig: null,
  registerAsCreator: async () => false,
  updateCreatorProfile: async () => false,
  updateWidgetConfig: async () => false,
  fetchCreatorTips: async () => {},
});

export const useCreator = () => useContext(CreatorContext);

interface CreatorProviderProps {
  children: ReactNode;
}

export const CreatorProvider: React.FC<CreatorProviderProps> = ({ children }) => {
  const { address, isConnected } = useWallet();
  const { registerCreator, updateCreator, isCreator: checkIsCreator } = useContract();
  
  const [creator, setCreator] = useState<Creator | null>(null);
  const [isCreator, setIsCreator] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [tips, setTips] = useState<Tip[]>([]);
  const [totalTips, setTotalTips] = useState<string>('0');
  const [widgetConfig, setWidgetConfig] = useState<WidgetConfig | null>(null);

  // Check if user is a creator when wallet is connected
  useEffect(() => {
    if (isConnected && address) {
      checkCreatorStatus();
    } else {
      setCreator(null);
      setIsCreator(false);
      setTips([]);
      setTotalTips('0');
      setWidgetConfig(null);
    }
  }, [isConnected, address]);

  const checkCreatorStatus = async () => {
    if (!address) return;
    
    setIsLoading(true);
    
    try {
      // In a real app, we would check the contract
      // For now, we'll check localStorage
      const storedCreator = localStorage.getItem(`creator-${address}`);
      
      if (storedCreator) {
        const parsedCreator = JSON.parse(storedCreator) as Creator;
        setCreator(parsedCreator);
        setIsCreator(true);
        setWidgetConfig(parsedCreator.widgetConfig);
      } else {
        // Check if creator exists in contract
        const isCreatorResult = await checkIsCreator(address);
        
        if (isCreatorResult) {
          // Create a mock creator for demo purposes
          const mockCreator: Creator = {
            creatorId: address,
            walletAddress: address,
            displayName: 'Demo Creator',
            widgetConfig: {
              theme: 'light',
              primaryColor: 'hsl(250 80% 50%)',
              accentColor: 'hsl(50 90% 60%)',
              message: 'Support my work with a tip!',
              defaultAmounts: ['0.001', '0.005', '0.01', '0.05'],
              showLeaderboard: true,
            },
            createdAt: Math.floor(Date.now() / 1000),
          };
          
          setCreator(mockCreator);
          setIsCreator(true);
          setWidgetConfig(mockCreator.widgetConfig);
          
          // Store in localStorage for demo purposes
          localStorage.setItem(`creator-${address}`, JSON.stringify(mockCreator));
        } else {
          setCreator(null);
          setIsCreator(false);
          setWidgetConfig(null);
        }
      }
    } catch (err) {
      console.error('Error checking creator status:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const registerAsCreator = async (
    displayName: string,
    config?: Partial<WidgetConfig>
  ): Promise<boolean> => {
    if (!address) return false;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, we would call the contract
      // For now, we'll simulate success and store in localStorage
      const success = await registerCreator(displayName);
      
      if (success) {
        const defaultConfig: WidgetConfig = {
          theme: 'light',
          primaryColor: 'hsl(250 80% 50%)',
          accentColor: 'hsl(50 90% 60%)',
          message: 'Support my work with a tip!',
          defaultAmounts: ['0.001', '0.005', '0.01', '0.05'],
          showLeaderboard: true,
        };
        
        const newCreator: Creator = {
          creatorId: address,
          walletAddress: address,
          displayName,
          widgetConfig: {
            ...defaultConfig,
            ...config,
          },
          createdAt: Math.floor(Date.now() / 1000),
        };
        
        setCreator(newCreator);
        setIsCreator(true);
        setWidgetConfig(newCreator.widgetConfig);
        
        // Store in localStorage for demo purposes
        localStorage.setItem(`creator-${address}`, JSON.stringify(newCreator));
        
        return true;
      }
      
      return false;
    } catch (err: any) {
      console.error('Error registering as creator:', err);
      setError(err.message || 'Failed to register as creator');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateCreatorProfile = async (displayName: string): Promise<boolean> => {
    if (!address || !creator) return false;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, we would call the contract
      // For now, we'll simulate success and update localStorage
      const success = await updateCreator(displayName);
      
      if (success) {
        const updatedCreator: Creator = {
          ...creator,
          displayName,
        };
        
        setCreator(updatedCreator);
        
        // Update in localStorage for demo purposes
        localStorage.setItem(`creator-${address}`, JSON.stringify(updatedCreator));
        
        return true;
      }
      
      return false;
    } catch (err: any) {
      console.error('Error updating creator profile:', err);
      setError(err.message || 'Failed to update creator profile');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateWidgetConfig = async (config: WidgetConfig): Promise<boolean> => {
    if (!address || !creator) return false;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, we would call an API
      // For now, we'll simulate success and update localStorage
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedCreator: Creator = {
        ...creator,
        widgetConfig: config,
      };
      
      setCreator(updatedCreator);
      setWidgetConfig(config);
      
      // Update in localStorage for demo purposes
      localStorage.setItem(`creator-${address}`, JSON.stringify(updatedCreator));
      
      return true;
    } catch (err: any) {
      console.error('Error updating widget config:', err);
      setError(err.message || 'Failed to update widget configuration');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCreatorTips = async (): Promise<void> => {
    if (!address || !creator) return;
    
    setIsLoading(true);
    
    try {
      // In a real app, we would call an API
      // For now, we'll check localStorage or generate mock data
      const storedTips = localStorage.getItem(`tips-${address}`);
      
      if (storedTips) {
        const parsedTips = JSON.parse(storedTips) as Tip[];
        setTips(parsedTips);
        
        // Calculate total tips
        const total = parsedTips.reduce((sum, tip) => {
          return sum + parseFloat(tip.amount);
        }, 0);
        
        setTotalTips(total.toString());
      } else {
        // Generate mock tips
        const mockTips: Tip[] = Array.from({ length: 5 }, (_, i) => ({
          tipId: `tip-${i}`,
          creatorId: address,
          tipperId: `0x${Math.random().toString(36).substring(2, 10)}`,
          amount: (Math.random() * 0.1).toFixed(4),
          message: i % 2 === 0 ? `This is a mock tip message #${i+1}` : '',
          transactionHash: `0x${Math.random().toString(36).substring(2, 10)}`,
          timestamp: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 604800),
        }));
        
        setTips(mockTips);
        
        // Calculate total tips
        const total = mockTips.reduce((sum, tip) => {
          return sum + parseFloat(tip.amount);
        }, 0);
        
        setTotalTips(total.toString());
        
        // Store in localStorage for demo purposes
        localStorage.setItem(`tips-${address}`, JSON.stringify(mockTips));
      }
    } catch (err) {
      console.error('Error fetching creator tips:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CreatorContext.Provider
      value={{
        creator,
        isCreator,
        isLoading,
        error,
        tips,
        totalTips,
        widgetConfig,
        registerAsCreator,
        updateCreatorProfile,
        updateWidgetConfig,
        fetchCreatorTips,
      }}
    >
      {children}
    </CreatorContext.Provider>
  );
};

