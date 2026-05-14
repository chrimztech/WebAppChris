import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { favoriteApi } from '@/services/api';
import { toast } from 'sonner';

interface FavoriteButtonProps {
  artworkId: number;
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  artworkId,
  variant = 'outline',
  size = 'icon',
}) => {
  const { user } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      checkFavoriteStatus();
    }
  }, [user, artworkId]);

  const checkFavoriteStatus = async () => {
    if (!user) return;
    try {
      const response = await favoriteApi.isFavorited(user.id.toString(), artworkId);
      if (response.data) {
        setIsFavorited(response.data as boolean);
      }
    } catch (error) {
      console.error('Failed to check favorite status:', error);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    setIsLoading(true);
    try {
      if (isFavorited) {
        await favoriteApi.remove(user.id.toString(), artworkId);
        setIsFavorited(false);
        toast.success('Removed from favorites');
      } else {
        await favoriteApi.add(user.id.toString(), artworkId);
        setIsFavorited(true);
        toast.success('Added to favorites!');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to update favorites');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className={isFavorited ? 'text-red-500' : ''}
    >
      <Heart
        className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`}
        fill={isFavorited ? 'currentColor' : 'none'}
      />
      <span className="ml-2 hidden sm:inline">
        {isFavorited ? 'Favorited' : 'Favorite'}
      </span>
    </Button>
  );
};
