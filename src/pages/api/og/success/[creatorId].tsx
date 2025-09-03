import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { creatorId } = req.query;
    
    // In a real app, we would generate an OG image
    // For now, we'll redirect to a placeholder
    res.redirect(307, 'https://placehold.co/1200x630/50a050/ffffff?text=Tip+Sent+Successfully!');
  } catch (error) {
    console.error('Error generating OG image:', error);
    res.redirect(307, 'https://placehold.co/1200x630/250080/ffffff?text=RemixTippy');
  }
}

