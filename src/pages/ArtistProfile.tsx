import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { MapPin, Star, Users, Eye, Heart, Calendar, Award, Palette, MessageSquare, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { userApi, artworkApi } from "@/services/api";
import { toast } from "sonner";

const ArtistProfile = () => {
  const { artistId } = useParams<{ artistId: string }>();

  const [artist, setArtist] = useState<any>(null);
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtistData = async () => {
      if (!artistId) return;

      try {
        setLoading(true);

        // Fetch artist profile
        const artistResponse = await userApi.getById(Number(artistId));
        if (artistResponse.success && artistResponse.data) {
          setArtist(artistResponse.data);
        }

        // Fetch artist's artworks
        const artworksResponse = await artworkApi.getAll({ artistId });
        if (artworksResponse.success && artworksResponse.data) {
          setArtworks(artworksResponse.data);
        }

      } catch (error: any) {
        console.error('Error fetching artist profile:', error);
        toast.error('Failed to load artist profile');
      } finally {
        setLoading(false);
      }
    };

    fetchArtistData();
  }, [artistId]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading artist profile...</span>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center h-64 text-red-500">
            <p className="text-lg font-semibold">Artist not found</p>
            <Button variant="outline" className="mt-4" onClick={() => window.history.back()}>
              Go Back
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
      <main>
        {/* Cover Image */}
        <div className="relative h-64 bg-gradient-to-r from-purple-500 to-pink-500">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="container mx-auto px-4 -mt-20 relative z-10">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <Avatar className="h-40 w-40 border-4 border-background">
              <AvatarImage src={artist.avatar} />
              <AvatarFallback>{artist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{artist.name}</h1>
                    {artist.verified && (
                      <Badge variant="default">
                        <Award className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground flex items-center gap-1 mb-2">
                    <MapPin className="h-4 w-4" />
                    {artist.location}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {artist.specialties.map((specialty) => (
                      <Badge key={specialty} variant="outline">{specialty}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                  <Button>Follow</Button>
                </div>
              </div>
              <p className="text-muted-foreground max-w-2xl">{artist.bio}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.rating}</div>
                <p className="text-sm text-muted-foreground">Rating</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.reviews}</div>
                <p className="text-sm text-muted-foreground">Reviews</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.followers.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Followers</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.artworks}</div>
                <p className="text-sm text-muted-foreground">Artworks</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.sales}</div>
                <p className="text-sm text-muted-foreground">Sales</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{artist.following}</div>
                <p className="text-sm text-muted-foreground">Following</p>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {artist.achievements.map((achievement) => (
                  <Badge key={achievement} variant="secondary" className="text-sm">
                    {achievement}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="artworks" className="space-y-6">
            <TabsList>
              <TabsTrigger value="artworks">Artworks ({artworks.length})</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
            </TabsList>

            <TabsContent value="artworks" className="space-y-6">
              {artworks.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  No artworks uploaded yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artworks.map((artwork) => (
                    <Card key={artwork.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-square bg-muted">
                        <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                          <span className="text-4xl">🎨</span>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium mb-2">{artwork.title || 'Untitled'}</h3>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(artwork.price || 0)}
                          </span>
                          <div className="flex gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" /> {artwork.views || 0}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" /> {artwork.likes || 0}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="about" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>About {`${artist.firstName || ''} ${artist.lastName || ''}`.trim() || 'Artist'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">Biography</h3>
                    <p className="text-muted-foreground">
                      {artist.bio || 'No biography available.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Contact</h3>
                    <p className="text-muted-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {artist.location || 'Location not specified'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Member Since</h3>
                    <p className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {artist.createdAt ? new Date(artist.createdAt).toLocaleDateString() : 'Unknown'}
                    </p>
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

export default ArtistProfile;
