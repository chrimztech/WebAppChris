import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Heart, 
  ShoppingCart, 
  Share2, 
  Eye, 
  Star, 
  MapPin, 
  Calendar, 
  Ruler, 
  Palette,
  MessageSquare,
  Loader2
} from "lucide-react";
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from "@/contexts/CartContext";
import { artworkApi, userApi } from '@/services/api';
import { Artwork, User } from '@/types';
import { ReviewSection } from '@/components/reviews/ReviewSection';
import { MessageButton } from '@/components/messaging/MessageButton';
import { FavoriteButton } from '@/components/favorites/FavoriteButton';
import { ImageGallery } from '@/components/gallery/ImageGallery';
import { toast } from 'sonner';

const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [artist, setArtist] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [relatedArtworks, setRelatedArtworks] = useState<Artwork[]>([]);

  useEffect(() => {
    if (id) {
      loadArtwork();
      loadRelatedArtworks();
    }
  }, [id]);

  const loadArtwork = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await artworkApi.getById(parseInt(id));
      if (response.data) {
        const artworkData = response.data as Artwork;
        setArtwork(artworkData);

        // Load artist info
        try {
          const artistResponse = await userApi.getById(parseInt(artworkData.artistId));
          if (artistResponse.data) {
            setArtist(artistResponse.data as User);
          }
        } catch (error) {
          console.error('Failed to load artist:', error);
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to load artwork');
    } finally {
      setIsLoading(false);
    }
  };

  const loadRelatedArtworks = async () => {
    if (!id) return;
    try {
      const response = await artworkApi.getAll({ size: 6 });
      if (response.data) {
        const raw = response.data as any;
        const allArtworks: Artwork[] = raw?.content ?? (Array.isArray(raw) ? raw : []);
        setRelatedArtworks(allArtworks.filter(a => a.id.toString() !== id).slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to load related artworks:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        </main>
      </div>
    );
  }

  if (!artwork) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Artwork not found</h2>
            <Button asChild>
              <Link to="/gallery">Back to Gallery</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const artworkImages = [artwork.imageUrl]; // In future, could have multiple images

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Artwork Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                {user && <FavoriteButton artworkId={artwork.id} />}
                <Button size="icon" variant="secondary">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Artwork Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{artwork.title}</h1>
              {artist && (
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={artist.profileImageUrl} />
                    <AvatarFallback>
                      {artist.firstName[0]}{artist.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Link 
                      to={`/artist/${artist.id}`}
                      className="font-medium hover:underline"
                    >
                      {artist.firstName} {artist.lastName}
                    </Link>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Lusaka, Zambia
                    </p>
                  </div>
                  {user && user.id.toString() !== artist.id.toString() && (
                    <MessageButton
                      targetUserId={artist.id.toString()}
                      targetUserName={`${artist.firstName} ${artist.lastName}`}
                      artworkId={artwork.id}
                      variant="outline"
                      size="sm"
                    />
                  )}
                </div>
              )}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">4.8</span>
                  <span className="text-muted-foreground">(24 reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span>{artwork.views} views</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  <span>{artwork.likes} likes</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-primary">ZMW {artwork.price.toLocaleString()}</span>
              </div>
              <Badge variant="default">In Stock</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{artwork.category}</p>
                </div>
              </div>
            </div>

            {artwork.description && (
              <div>
                <h3 className="font-medium mb-2">Description</h3>
                <p className="text-muted-foreground">{artwork.description}</p>
              </div>
            )}

            <div className="flex gap-4">
              <Button size="lg" className="flex-1" onClick={() => addToCart(artwork.id)}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              {user && <FavoriteButton artworkId={artwork.id} size="lg" />}
            </div>

            {artist && (
              <Card>
                <CardHeader>
                  <CardTitle>About the Artist</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={artist.profileImageUrl} />
                      <AvatarFallback>
                        {artist.firstName[0]}{artist.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Link 
                        to={`/artist/${artist.id}`}
                        className="font-medium hover:underline text-lg"
                      >
                        {artist.firstName} {artist.lastName}
                      </Link>
                      <p className="text-sm text-muted-foreground">Professional Artist</p>
                      {artist.bio && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {artist.bio}
                        </p>
                      )}
                    </div>
                    <MessageButton
                      targetUserId={artist.id.toString()}
                      targetUserName={`${artist.firstName} ${artist.lastName}`}
                      variant="outline"
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Tabs for Reviews */}
        <div className="mt-12">
          <Tabs defaultValue="reviews">
            <TabsList>
              <TabsTrigger value="reviews">Reviews & Ratings</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>

            <TabsContent value="reviews" className="mt-6">
              {artist && (
                <ReviewSection
                  artistId={artist.id.toString()}
                  artistName={`${artist.firstName} ${artist.lastName}`}
                  artworkId={artwork.id}
                />
              )}
            </TabsContent>

            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Artwork Details</h3>
                      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-muted-foreground">Category</dt>
                          <dd className="font-medium">{artwork.category}</dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground">Price</dt>
                          <dd className="font-medium">ZMW {artwork.price.toLocaleString()}</dd>
                        </div>
                      </dl>
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-2">Shipping</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                        <li>Free shipping on orders over ZMW 500</li>
                        <li>Standard delivery: 3-5 business days</li>
                        <li>Artwork will be carefully packaged and insured</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ArtworkDetail;
