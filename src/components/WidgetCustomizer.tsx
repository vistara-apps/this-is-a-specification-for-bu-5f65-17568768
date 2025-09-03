import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import TippyButton from './TippyButton';
import TippyInput from './TippyInput';
import { Label } from '@/components/ui/label';
import { WidgetConfig } from '@/types';
import { useCreator } from '@/contexts/CreatorContext';

interface WidgetCustomizerProps {
  className?: string;
  onSave?: () => void;
}

const WidgetCustomizer: React.FC<WidgetCustomizerProps> = ({
  className,
  onSave,
}) => {
  const { widgetConfig, updateWidgetConfig, isLoading } = useCreator();
  
  const [config, setConfig] = useState<WidgetConfig>(
    widgetConfig || {
      theme: 'light',
      primaryColor: 'hsl(250 80% 50%)',
      accentColor: 'hsl(50 90% 60%)',
      message: 'Support my work with a tip!',
      defaultAmounts: ['0.001', '0.005', '0.01', '0.05'],
      showLeaderboard: true,
    }
  );
  
  const [defaultAmountsString, setDefaultAmountsString] = useState<string>(
    config.defaultAmounts.join(', ')
  );
  
  const handleChange = (field: keyof WidgetConfig, value: any) => {
    setConfig(prev => ({
      ...prev,
      [field]: value,
    }));
  };
  
  const handleDefaultAmountsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDefaultAmountsString(e.target.value);
    
    // Parse the comma-separated string into an array
    const amounts = e.target.value
      .split(',')
      .map(a => a.trim())
      .filter(a => a && !isNaN(parseFloat(a)));
    
    handleChange('defaultAmounts', amounts);
  };
  
  const handleSave = async () => {
    const success = await updateWidgetConfig(config);
    if (success && onSave) {
      onSave();
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <h3 className="text-lg font-semibold">Customize Your Tip Widget</h3>
        <p className="text-sm text-muted-foreground">
          Personalize how your tipping widget looks and functions
        </p>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="appearance">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="appearance" className="flex-1">Appearance</TabsTrigger>
            <TabsTrigger value="amounts" className="flex-1">Tip Amounts</TabsTrigger>
            <TabsTrigger value="message" className="flex-1">Message</TabsTrigger>
          </TabsList>
          
          <TabsContent value="appearance" className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="flex gap-2">
                <TippyButton
                  variant={config.theme === 'light' ? 'primary' : 'secondary'}
                  onClick={() => handleChange('theme', 'light')}
                >
                  Light
                </TippyButton>
                <TippyButton
                  variant={config.theme === 'dark' ? 'primary' : 'secondary'}
                  onClick={() => handleChange('theme', 'dark')}
                >
                  Dark
                </TippyButton>
                <TippyButton
                  variant={config.theme === 'auto' ? 'primary' : 'secondary'}
                  onClick={() => handleChange('theme', 'auto')}
                >
                  Auto
                </TippyButton>
              </div>
            </div>
            
            <TippyInput
              label="Primary Color"
              type="color"
              value={config.primaryColor}
              onChange={(e) => handleChange('primaryColor', e.target.value)}
            />
            
            <TippyInput
              label="Accent Color"
              type="color"
              value={config.accentColor}
              onChange={(e) => handleChange('accentColor', e.target.value)}
            />
            
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="showLeaderboard"
                checked={config.showLeaderboard}
                onChange={(e) => handleChange('showLeaderboard', e.target.checked)}
              />
              <Label htmlFor="showLeaderboard">
                Show leaderboard on widget
              </Label>
            </div>
          </TabsContent>
          
          <TabsContent value="amounts" className="space-y-4">
            <TippyInput
              label="Default Tip Amounts (ETH, comma-separated)"
              value={defaultAmountsString}
              onChange={handleDefaultAmountsChange}
              placeholder="0.001, 0.005, 0.01, 0.05"
            />
            
            <div className="pt-2">
              <Label className="mb-2 block">Preview</Label>
              <div className="flex flex-wrap gap-2">
                {config.defaultAmounts.map((amount) => (
                  <TippyButton
                    key={amount}
                    variant="secondary"
                    size="sm"
                    disabled
                    amount={amount}
                  >
                    Tip
                  </TippyButton>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="message" className="space-y-4">
            <TippyInput
              label="Widget Message"
              value={config.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Support my work with a tip!"
            />
            
            <div className="pt-2">
              <Label className="mb-2 block">Preview</Label>
              <div className="p-3 bg-muted/30 rounded-md text-sm">
                {config.message || 'No message set'}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="bg-muted/20 pt-3">
        <TippyButton
          onClick={handleSave}
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </TippyButton>
      </CardFooter>
    </Card>
  );
};

export default WidgetCustomizer;

