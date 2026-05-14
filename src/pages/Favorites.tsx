import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from '@/contexts/AuthContext';
import { favoriteApi, userApi } from '@/services/api';
import { Favorite, User } from '@/types';
import { Heart, Trash2, Loader2, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';

const Favorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [artists, setArtists] = useState<Record<string, User>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const response = await favoriteApi.getUserFavorites(user.id.toString());
      if (response.data) {
        const favs = response.data as Favorite[];
        setFavorites(favs);

        // Load artist info for each favorite
        const artistIds = [...new Set(favs.map(f => f.artworkId.toString()))];
        // In a real app, you'd fetch artist details for each artwork
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to load favorites');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFavorite = async (artworkId: number) => {
    if (!user) return;
    try {
      await favoriteApi.remove(user.id.toString(), artworkId);
      setFavorites(prev => prev.filter(f => f.artworkId !== artworkId));
      toast.success('Removed from favorites');
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove favorite');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Please login to view your favorites</h2>
            <Button asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Favorites</h1>
          <p className="text-muted-foreground">Artworks you've saved</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : favorites.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-lg">No favorites yet</p>
              <Button className="mt-4" asChild>
                <Link to="/gallery">Browse Gallery</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
              <Card key={favorite.id} className="overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={favorite.artworkImageUrl}
                    alt={favorite.artworkTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveFavorite(favorite.artworkId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg truncate">{favorite.artworkTitle}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <Button asChild size="sm">
                      <Link to={`/artwork/${favorite.artworkId}`}>View Artwork</Link>
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      Added {new Date(favorite.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Favorites;
