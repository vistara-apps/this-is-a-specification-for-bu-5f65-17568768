import { NextApiRequest, NextApiResponse } from 'next';
import { Creator } from '@/types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { creatorId } = req.query;
    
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
    
    // Parse the frame action
    const { untrustedData } = req.body;
    const buttonIndex = untrustedData?.buttonIndex || 1;
    
    // Determine tip amount based on button index
    let tipAmount = '0.001';
    let customTip = false;
    
    switch (buttonIndex) {
      case 1:
        tipAmount = '0.001';
        break;
      case 2:
        tipAmount = '0.01';
        break;
      case 3:
        tipAmount = '0.05';
        break;
      case 4:
        customTip = true;
        break;
      default:
        tipAmount = '0.001';
    }
    
    // Generate the appropriate frame response
    if (customTip) {
      // Return a frame with input for custom tip amount
      return res.status(200).json({
        frames: {
          version: 'vNext',
          image: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og/creator/${creatorId}`,
          input: {
            text: 'Enter tip amount in ETH',
          },
          buttons: [
            {
              label: 'Send Tip',
              action: 'tx',
              target: creator.walletAddress,
              postUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/frame/tip-success/${creatorId}`,
            },
            {
              label: 'Cancel',
              action: 'post',
              target: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/frame/tip/${creatorId}`,
            },
          ],
        },
      });
    } else {
      // Return a frame with the selected tip amount
      return res.status(200).json({
        frames: {
          version: 'vNext',
          image: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og/tip/${creatorId}?amount=${tipAmount}`,
          buttons: [
            {
              label: `Confirm ${tipAmount} ETH Tip`,
              action: 'tx',
              target: creator.walletAddress,
              value: tipAmount,
              postUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/frame/tip-success/${creatorId}`,
            },
            {
              label: 'Cancel',
              action: 'post',
              target: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/frame/tip/${creatorId}`,
            },
          ],
        },
      });
    }
  } catch (error) {
    console.error('Error processing frame action:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

