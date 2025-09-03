import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/contexts/WalletContext';
import { useCreator } from '@/contexts/CreatorContext';
import TippyButton from '@/components/TippyButton';
import { formatAddress } from '@/utils/format';

export default function Home() {
  const { address, connect, isConnected, isConnecting } = useWallet();
  const { creator, isCreator } = useCreator();

  return (
    <>
      <Head>
        <title>RemixTippy | Tip creators directly on Base</title>
        <meta name="description" content="A Base MiniApp for creators to easily receive tips via a customizable widget and for supporters to tip them easily." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <div className="container max-w-6xl mx-auto px-4 py-12">
          <header className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-lg font-bold">R</span>
              </div>
              <h1 className="text-2xl font-bold">RemixTippy</h1>
            </div>
            
            <div>
              {isConnected ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm hidden md:inline-block">
                    {formatAddress(address || '')}
                  </span>
                  {isCreator ? (
                    <Link href="/dashboard">
                      <TippyButton>Dashboard</TippyButton>
                    </Link>
                  ) : (
                    <Link href="/register">
                      <TippyButton>Become a Creator</TippyButton>
                    </Link>
                  )}
                </div>
              ) : (
                <TippyButton onClick={connect} disabled={isConnecting}>
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </TippyButton>
              )}
            </div>
          </header>

          <section className="grid md:grid-cols-2 gap-12 items-center py-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">
                Tip creators directly on Base with custom widgets
              </h2>
              <p className="text-lg mb-6 text-muted-foreground">
                A simple way for creators to receive tips and for supporters to show appreciation, 
                with automated payouts and recognition.
              </p>
              <div className="flex flex-wrap gap-4">
                {isConnected ? (
                  isCreator ? (
                    <Link href="/dashboard">
                      <TippyButton size="lg">Go to Dashboard</TippyButton>
                    </Link>
                  ) : (
                    <Link href="/register">
                      <TippyButton size="lg">Become a Creator</TippyButton>
                    </Link>
                  )
                ) : (
                  <TippyButton size="lg" onClick={connect} disabled={isConnecting}>
                    {isConnecting ? 'Connecting...' : 'Get Started'}
                  </TippyButton>
                )}
                <Link href="/explore">
                  <Button variant="outline" size="lg">
                    Explore Creators
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="bg-card rounded-lg shadow-card p-6 border">
              <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <div className="mt-4 space-y-2">
                <h3 className="text-xl font-semibold">Customizable Tipping Widget</h3>
                <p className="text-muted-foreground">
                  Personalize your tipping experience with custom branding, messages, and tip amounts.
                </p>
              </div>
            </div>
          </section>

          <section className="py-12">
            <h2 className="text-2xl font-bold mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl">🎨</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Customizable Widget</h3>
                <p className="text-muted-foreground">
                  Create a personalized tipping experience with your branding and message.
                </p>
              </div>
              
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl">💸</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Automated Payouts</h3>
                <p className="text-muted-foreground">
                  Tips are automatically processed and sent to your wallet address.
                </p>
              </div>
              
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl">🏆</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Tipping Leaderboard</h3>
                <p className="text-muted-foreground">
                  Recognize your most generous supporters with a public leaderboard.
                </p>
              </div>
            </div>
          </section>

          <section className="py-12">
            <h2 className="text-2xl font-bold mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center mb-4">
                  <span className="font-bold">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
                <p className="text-muted-foreground">
                  Connect your Base wallet and register as a creator.
                </p>
              </div>
              
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center mb-4">
                  <span className="font-bold">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Customize Your Widget</h3>
                <p className="text-muted-foreground">
                  Personalize your tipping widget with your branding and message.
                </p>
              </div>
              
              <div className="bg-card rounded-lg shadow-card p-6 border">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center mb-4">
                  <span className="font-bold">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Share & Receive Tips</h3>
                <p className="text-muted-foreground">
                  Embed your widget on your website or share as a Farcaster Frame.
                </p>
              </div>
            </div>
          </section>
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

