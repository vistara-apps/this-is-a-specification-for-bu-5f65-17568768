// Creator types
export interface Creator {
  creatorId: string;
  walletAddress: string;
  displayName: string;
  widgetConfig: WidgetConfig;
  createdAt: number;
}

export interface WidgetConfig {
  theme: 'light' | 'dark' | 'auto';
  primaryColor: string;
  accentColor: string;
  message: string;
  defaultAmounts: string[];
  showLeaderboard: boolean;
}

// Tip types
export interface Tip {
  tipId: string;
  creatorId: string;
  tipperId: string;
  amount: string;
  message: string;
  transactionHash: string;
  timestamp: number;
}

// Leaderboard types
export interface LeaderboardEntry {
  walletAddress: string;
  displayName?: string;
  totalAmount: string;
  tipCount: number;
  lastTipTimestamp: number;
}

// Notification types
export enum NotificationType {
  NEW_TIP = 'new_tip',
  MILESTONE = 'milestone',
  PAYOUT = 'payout',
}

export interface Notification {
  id: string;
  type: NotificationType;
  recipientId: string;
  message: string;
  data: any;
  read: boolean;
  timestamp: number;
}

// Window type extension for Ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

