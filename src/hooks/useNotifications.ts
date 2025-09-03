import { useState, useEffect } from 'react';
import { Notification, NotificationType } from '@/types';
import { useWallet } from '@/contexts/WalletContext';

export function useNotifications() {
  const { address, isConnected } = useWallet();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch notifications when wallet is connected
  useEffect(() => {
    if (isConnected && address) {
      fetchNotifications();
    } else {
      setNotifications([]);
      setUnreadCount(0);
    }
  }, [isConnected, address]);

  const fetchNotifications = async () => {
    if (!address) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be an API call
      // For now, we'll simulate with mock data
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate mock notifications
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: NotificationType.NEW_TIP,
          recipientId: address,
          message: 'You received a new tip of 0.01 ETH!',
          data: {
            amount: '0.01',
            from: `0x${Math.random().toString(36).substring(2, 10)}`,
            timestamp: Math.floor(Date.now() / 1000) - 3600,
          },
          read: false,
          timestamp: Math.floor(Date.now() / 1000) - 3600,
        },
        {
          id: '2',
          type: NotificationType.MILESTONE,
          recipientId: address,
          message: 'Congratulations! You reached 10 tips!',
          data: {
            milestone: '10 tips',
            timestamp: Math.floor(Date.now() / 1000) - 86400,
          },
          read: true,
          timestamp: Math.floor(Date.now() / 1000) - 86400,
        },
        {
          id: '3',
          type: NotificationType.PAYOUT,
          recipientId: address,
          message: 'Your tips have been processed and sent to your wallet.',
          data: {
            amount: '0.05',
            timestamp: Math.floor(Date.now() / 1000) - 172800,
          },
          read: true,
          timestamp: Math.floor(Date.now() / 1000) - 172800,
        },
      ];
      
      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(n => !n.read).length);
    } catch (err) {
      console.error('Error fetching notifications:', err);
      setError('Failed to load notifications');
    } finally {
      setIsLoading(false);
    }
  };

  const markAsRead = async (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
    
    setUnreadCount(prev => Math.max(0, prev - 1));
    
    // In a real app, we would make an API call to update the notification status
  };

  const markAllAsRead = async () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    
    setUnreadCount(0);
    
    // In a real app, we would make an API call to update all notifications
  };

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
}

