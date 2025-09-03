import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import TippyButton from './TippyButton';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Creator } from '@/types';

interface WidgetEmbedCodeProps {
  creator: Creator;
  className?: string;
}

const WidgetEmbedCode: React.FC<WidgetEmbedCodeProps> = ({
  creator,
  className,
}) => {
  const [copied, setCopied] = useState<string | null>(null);
  const [embedType, setEmbedType] = useState<'iframe' | 'frame'>('iframe');
  
  const baseUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/widget/${creator.creatorId}`
    : `/widget/${creator.creatorId}`;
  
  const iframeCode = `<iframe
  src="${baseUrl}"
  width="100%"
  height="400"
  frameborder="0"
  style="border-radius: 12px; overflow: hidden;"
></iframe>`;

  const frameCode = `<meta property="fc:frame" content="vNext" />
<meta property="fc:frame:image" content="${window?.location.origin || ''}/api/og/creator/${creator.creatorId}" />
<meta property="fc:frame:button:1" content="Tip 0.001 ETH" />
<meta property="fc:frame:button:2" content="Tip 0.01 ETH" />
<meta property="fc:frame:button:3" content="Tip 0.05 ETH" />
<meta property="fc:frame:button:4" content="Custom Tip" />
<meta property="fc:frame:post_url" content="${window?.location.origin || ''}/api/frame/tip/${creator.creatorId}" />`;

  const handleCopy = (type: 'iframe' | 'frame') => {
    const code = type === 'iframe' ? iframeCode : frameCode;
    navigator.clipboard.writeText(code);
    setCopied(type);
    
    setTimeout(() => {
      setCopied(null);
    }, 2000);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <h3 className="text-lg font-semibold">Embed Your Tip Widget</h3>
        <p className="text-sm text-muted-foreground">
          Add your tipping widget to your website or Farcaster Frame
        </p>
      </CardHeader>
      
      <CardContent>
        <Tabs 
          defaultValue="iframe" 
          value={embedType}
          onValueChange={(value) => setEmbedType(value as 'iframe' | 'frame')}
        >
          <TabsList className="w-full mb-4">
            <TabsTrigger value="iframe" className="flex-1">Website Embed</TabsTrigger>
            <TabsTrigger value="frame" className="flex-1">Farcaster Frame</TabsTrigger>
          </TabsList>
          
          <TabsContent value="iframe" className="space-y-4">
            <div className="space-y-2">
              <Label>Embed Code</Label>
              <div className="bg-muted p-3 rounded-md overflow-x-auto">
                <pre className="text-xs">{iframeCode}</pre>
              </div>
              <p className="text-xs text-muted-foreground">
                Add this code to your website to embed your tipping widget.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="frame" className="space-y-4">
            <div className="space-y-2">
              <Label>Frame Code</Label>
              <div className="bg-muted p-3 rounded-md overflow-x-auto">
                <pre className="text-xs">{frameCode}</pre>
              </div>
              <p className="text-xs text-muted-foreground">
                Add this code to your website to create a Farcaster Frame for tipping.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="bg-muted/20 pt-3">
        <TippyButton
          onClick={() => handleCopy(embedType)}
          className="w-full"
        >
          {copied === embedType ? 'Copied!' : 'Copy Code'}
        </TippyButton>
      </CardFooter>
    </Card>
  );
};

export default WidgetEmbedCode;

