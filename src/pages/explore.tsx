import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import TippyButton from '@/components/TippyButton';
import TippyInput from '@/components/TippyInput';
import CreatorProfileCard from '@/components/CreatorProfileCard';
import { Creator } from '@/types';
import { useWallet } from '@/contexts/WalletContext';
import { formatAddress } from '@/utils/format';

export default function Explore() {
  const { address, connect, isConnected, isConnecting } = useWallet();
  
  const [creators, setCreators] = useState<Creator[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  useEffect(() => {
    fetchCreators();
  }, []);
  
  const fetchCreators = async () => {
    setIsLoading(true);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate with localStorage
      const storedCreators = Object.keys(localStorage)
        .filter(key => key.startsWith('creator-'))
        .map(key => JSON.parse(localStorage.getItem(key) || '{}') as Creator);
      
      // If no creators found, generate mock data
      if (storedCreators.length === 0) {
        const mockCreators: Creator[] = Array.from({ length: 6 }, (_, i) => ({
          creatorId: `creator-${i}`,
          walletAddress: `0x${Math.random().toString(36).substring(2, 10)}`,
          displayName: `Creator ${i + 1}`,
          widgetConfig: {
            theme: 'light',
            primaryColor: 'hsl(250 80% 50%)',
            accentColor: 'hsl(50 90% 60%)',
            message: `This is creator ${i + 1}'s tipping widget!`,
            defaultAmounts: ['0.001', '0.005', '0.01', '0.05'],
            showLeaderboard: true,
          },
          createdAt: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 2592000),
        }));
        
        setCreators(mockCreators);
      } else {
        setCreators(storedCreators);
      }
    } catch (err) {
      console.error('Error fetching creators:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const filteredCreators = creators.filter(creator => 
    creator.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>Explore Creators | RemixTippy</title>
        <meta name="description" content="Discover creators to support with tips on RemixTippy." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <div className="container max-w-6xl mx-auto px-4 py-12">
          <header className="flex justify-between items-center mb-12">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-lg font-bold">R</span>
              </div>
              <h1 className="text-2xl font-bold">RemixTippy</h1>
            </Link>
            
            <div>
              {isConnected ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm hidden md:inline-block">
                    {formatAddress(address || '')}
                  </span>
                  <Link href="/dashboard">
                    <TippyButton>Dashboard</TippyButton>
                  </Link>
                </div>
              ) : (
                <TippyButton onClick={connect} disabled={isConnecting}>
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </TippyButton>
              )}
            </div>
          </header>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Explore Creators</h2>
            <p className="text-muted-foreground">
              Discover creators to support with tips
            </p>
          </div>
          
          <div className="mb-8 max-w-md">
            <TippyInput
              placeholder="Search creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <p>Loading creators...</p>
            </div>
          ) : filteredCreators.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No creators found</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCreators.map((creator) => (
                <Link 
                  key={creator.creatorId} 
                  href={`/widget/${creator.creatorId}`}
                  className="block"
                >
                  <CreatorProfileCard
                    creator={creator}
                    totalTips="0"
                    tipCount={0}
                    variant="compact"
                    onTip={() => {}}
                    className="h-full transition-transform hover:scale-[1.02]"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
        
        <footer className="bg-muted/30 py-8 border-t mt-12">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">R</span>
                </div>
                <span className="font-semibold">RemixTippy</span>
              </div>
              
              <div className="flex gap-6">
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
                  About
                </Link>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                  Terms
                </Link>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                  Privacy
                </Link>
              </div>
            </div>
            
            <div className="mt-6 text-center text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} RemixTippy. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

