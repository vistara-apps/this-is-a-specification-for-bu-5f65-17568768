import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { creatorId } = req.query;
    const { untrustedData, trustedData } = req.body;
    
    // In a real app, we would process the transaction data
    // and update our database with the tip information
    
    // For now, we'll just return a success frame
    return res.status(200).json({
      frames: {
        version: 'vNext',
        image: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og/success/${creatorId}`,
        buttons: [
          {
            label: 'View Creator',
            action: 'link',
            target: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/widget/${creatorId}`,
          },
          {
            label: 'Tip Again',
            action: 'post',
            target: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/frame/tip/${creatorId}`,
          },
        ],
      },
    });
  } catch (error) {
    console.error('Error processing tip success:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

