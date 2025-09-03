import { NextApiRequest, NextApiResponse } from 'next';
import { Creator } from '@/types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { creatorId, amount } = req.query;
    
    // In a real app, we would fetch the creator from a database
    // For now, we'll simulate with a mock creator
    const creator: Creator = {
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
    
    // In a real app, we would generate an OG image
    // For now, we'll redirect to a placeholder
    res.redirect(307, `https://placehold.co/1200x630/250080/ffffff?text=Tip+${encodeURIComponent(creator.displayName)}+${amount}+ETH`);
  } catch (error) {
    console.error('Error generating OG image:', error);
    res.redirect(307, 'https://placehold.co/1200x630/250080/ffffff?text=RemixTippy');
  }
}

