import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { MinikitProvider } from '@base-sdk/minikit-provider';
import { WalletProvider } from '@/contexts/WalletContext';
import { CreatorProvider } from '@/contexts/CreatorContext';
import { TipProvider } from '@/contexts/TipContext';
import { ToastProvider } from '@/components/ui/toast';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MinikitProvider>
      <WalletProvider>
        <CreatorProvider>
          <TipProvider>
            <ToastProvider>
              <Component {...pageProps} />
            </ToastProvider>
          </TipProvider>
        </CreatorProvider>
      </WalletProvider>
    </MinikitProvider>
  );
}

