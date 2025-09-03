import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import TipWidget from '@/components/TipWidget';
import { Creator } from '@/types';

export default function WidgetPage() {
  const router = useRouter();
  const { creatorId } = router.query;
  
  const [creator, setCreator] = useState<Creator | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    if (creatorId) {
      fetchCreator();
    }
  }, [creatorId]);
  
  const fetchCreator = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate with localStorage
      const storedCreators = Object.keys(localStorage)
        .filter(key => key.startsWith('creator-'))
        .map(key => JSON.parse(localStorage.getItem(key) || '{}') as Creator);
      
      const foundCreator = storedCreators.find(c => c.creatorId === creatorId);
      
      if (foundCreator) {
        setCreator(foundCreator);
      } else {
        // For demo purposes, create a mock creator
        const mockCreator: Creator = {
          creatorId: creatorId as string,
          walletAddress: `0x${Math.random().toString(36).substring(2, 10)}`,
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
      }
    } catch (err) {
      console.error('Error fetching creator:', err);
      setError('Failed to load creator information');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleTipSuccess = () => {
    // In a real app, we might want to refresh data or show a notification
    console.log('Tip sent successfully!');
  };

  return (
    <>
      <Head>
        <title>Tip Widget | RemixTippy</title>
        <meta name="description" content="Send a tip to support this creator." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-background p-4 flex items-center justify-center">
        {isLoading ? (
          <div className="text-center">
            <p>Loading widget...</p>
          </div>
        ) : error ? (
          <div className="text-center text-destructive">
            <p>{error}</p>
          </div>
        ) : creator ? (
          <TipWidget
            creator={creator}
            onSuccess={handleTipSuccess}
            className="w-full max-w-md"
          />
        ) : (
          <div className="text-center text-destructive">
            <p>Creator not found</p>
          </div>
        )}
      </main>
    </>
  );
}

