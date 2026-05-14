import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageSquare, Bell } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { messageApi, notificationApi } from '@/services/api';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface MessageButtonProps {
  targetUserId: string;
  targetUserName?: string;
  artworkId?: number;
  commissionId?: number;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const MessageButton: React.FC<MessageButtonProps> = ({
  targetUserId,
  targetUserName = 'User',
  artworkId,
  commissionId,
  variant = 'outline',
  size = 'default',
}) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      loadUnreadCount();
    }
  }, [user]);

  const loadUnreadCount = async () => {
    if (!user) return;
    try {
      const response = await notificationApi.getUnreadCount(user.id.toString());
      if (response.data) {
        setUnreadCount(response.data as number);
      }
    } catch (error) {
      console.error('Failed to load unread count:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!user || !message.trim()) return;

    try {
      await messageApi.send({
        senderId: user.id.toString(),
        receiverId: targetUserId,
        content: message,
        artworkId,
        commissionId,
      });

      // Also create a notification for the receiver
      await notificationApi.create(
        targetUserId,
        'New Message',
        `${user.firstName} ${user.lastName} sent you a message`,
        'MESSAGE',
        `/messages?userId=${targetUserId}`
      );

      toast.success('Message sent!');
      setMessage('');
      setIsOpen(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to send message');
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size}>
          <MessageSquare className="h-4 w-4 mr-2" />
          Contact {targetUserName}
          {unreadCount > 0 && (
            <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="p-4">
          <h4 className="font-medium mb-2">Send a message</h4>
          <textarea
            className="w-full p-2 border rounded-md text-sm min-h-[100px] resize-none"
            placeholder={`Hi ${targetUserName}, I'm interested in...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex justify-end mt-2">
            <Button size="sm" onClick={handleSendMessage} disabled={!message.trim()}>
              Send
            </Button>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
