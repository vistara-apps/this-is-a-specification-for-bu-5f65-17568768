import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import TippyButton from '@/components/TippyButton';
import TippyInput from '@/components/TippyInput';
import { useWallet } from '@/contexts/WalletContext';
import { useCreator } from '@/contexts/CreatorContext';
import { formatAddress } from '@/utils/format';

export default function Register() {
  const router = useRouter();
  const { address, connect, isConnected, isConnecting } = useWallet();
  const { registerAsCreator, isCreator, isLoading } = useCreator();
  
  const [displayName, setDisplayName] = useState<string>('');
  const [message, setMessage] = useState<string>('Support my work with a tip!');
  const [error, setError] = useState<string | null>(null);
  
  // Redirect if already a creator
  useEffect(() => {
    if (isCreator) {
      router.push('/dashboard');
    }
  }, [isCreator, router]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!displayName.trim()) {
      setError('Display name is required');
      return;
    }
    
    try {
      const success = await registerAsCreator(displayName, {
        message,
      });
      
      if (success) {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Error registering as creator:', err);
      setError('Failed to register as creator. Please try again.');
    }
  };

  return (
    <>
      <Head>
        <title>Become a Creator | RemixTippy</title>
        <meta name="description" content="Register as a creator on RemixTippy and start receiving tips." />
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
                  <span className="text-sm">
                    {formatAddress(address || '')}
                  </span>
                </div>
              ) : (
                <TippyButton onClick={connect} disabled={isConnecting}>
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </TippyButton>
              )}
            </div>
          </header>

          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">Become a Creator</h2>
            
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Creator Registration</h3>
                <p className="text-sm text-muted-foreground">
                  Set up your creator profile to start receiving tips
                </p>
              </CardHeader>
              
              <CardContent>
                {!isConnected ? (
                  <div className="text-center py-6">
                    <p className="mb-4 text-muted-foreground">
                      Connect your wallet to register as a creator
                    </p>
                    <TippyButton onClick={connect} disabled={isConnecting}>
                      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                    </TippyButton>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <TippyInput
                      label="Display Name"
                      placeholder="Your creator name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      error={error || undefined}
                    />
                    
                    <TippyInput
                      label="Widget Message (optional)"
                      placeholder="Support my work with a tip!"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    
                    <div className="pt-2">
                      <p className="text-xs text-muted-foreground mb-2">
                        By registering, you agree to our{' '}
                        <Link href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                      </p>
                    </div>
                  </form>
                )}
              </CardContent>
              
              {isConnected && (
                <CardFooter className="bg-muted/20 pt-3">
                  <TippyButton
                    onClick={handleSubmit}
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Registering...' : 'Register as Creator'}
                  </TippyButton>
                </CardFooter>
              )}
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}

