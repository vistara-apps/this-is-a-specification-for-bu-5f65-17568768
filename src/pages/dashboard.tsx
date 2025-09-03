import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import TippyButton from '@/components/TippyButton';
import CreatorProfileCard from '@/components/CreatorProfileCard';
import TipActivityDashboard from '@/components/TipActivityDashboard';
import Leaderboard from '@/components/Leaderboard';
import WidgetCustomizer from '@/components/WidgetCustomizer';
import WidgetEmbedCode from '@/components/WidgetEmbedCode';
import { useWallet } from '@/contexts/WalletContext';
import { useCreator } from '@/contexts/CreatorContext';
import { formatAddress, formatEth } from '@/utils/format';

export default function Dashboard() {
  const router = useRouter();
  const { address, connect, isConnected, isConnecting, balance } = useWallet();
  const { creator, isCreator, tips, totalTips, fetchCreatorTips } = useCreator();
  
  const [activeTab, setActiveTab] = useState<string>('overview');
  
  // Redirect if not a creator
  useEffect(() => {
    if (isConnected && !isCreator) {
      router.push('/register');
    } else if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, isCreator, router]);
  
  // Fetch creator tips
  useEffect(() => {
    if (isCreator) {
      fetchCreatorTips();
    }
  }, [isCreator, fetchCreatorTips]);
  
  if (!isConnected || !creator) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Creator Dashboard | RemixTippy</title>
        <meta name="description" content="Manage your creator profile and view your tip activity." />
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
            
            <div className="flex items-center gap-4">
              <div className="text-sm hidden md:block">
                <span className="text-muted-foreground">Balance:</span>{' '}
                <span className="font-medium">{formatEth(balance)} ETH</span>
              </div>
              <div className="text-sm">
                {formatAddress(address || '')}
              </div>
            </div>
          </header>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Creator Dashboard</h2>
            <p className="text-muted-foreground">
              Manage your creator profile and view your tip activity
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <CreatorProfileCard
                creator={creator}
                totalTips={totalTips}
                tipCount={tips.length}
              />
            </div>
            
            <div className="bg-card rounded-lg shadow-card p-6 border">
              <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Tips Received</p>
                  <p className="text-2xl font-semibold">{formatEth(totalTips)} ETH</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Number of Supporters</p>
                  <p className="text-2xl font-semibold">{tips.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Widget Views</p>
                  <p className="text-2xl font-semibold">0</p>
                </div>
              </div>
            </div>
          </div>
          
          <Tabs 
            defaultValue="overview" 
            value={activeTab}
            onValueChange={setActiveTab}
            className="mb-8"
          >
            <TabsList className="w-full max-w-md mx-auto mb-6">
              <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
              <TabsTrigger value="customize" className="flex-1">Customize</TabsTrigger>
              <TabsTrigger value="embed" className="flex-1">Embed</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <TipActivityDashboard creatorId={creator.creatorId} />
                <Leaderboard creatorId={creator.creatorId} />
              </div>
            </TabsContent>
            
            <TabsContent value="customize">
              <div className="max-w-lg mx-auto">
                <WidgetCustomizer />
              </div>
            </TabsContent>
            
            <TabsContent value="embed">
              <div className="max-w-lg mx-auto">
                <WidgetEmbedCode creator={creator} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <footer className="bg-muted/30 py-8 border-t">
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

