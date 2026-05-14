import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, MapPin, Star, Users, Eye, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { userApi } from "@/services/api";
import { toast } from "sonner";

const Artists = () => {
  const [artists, setArtists] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const response = await userApi.getArtists();
        const artistsData = response.success ? response.data : (response.data || response);
        setArtists(Array.isArray(artistsData) ? artistsData : []);
      } catch (error) {
        toast.error("Failed to load artists");
        setArtists([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArtists();
  }, []);

  const specialties = ["All", "Oil Painting", "Digital Art", "Sculpture", "Photography", "Mixed Media", "Watercolor", "Charcoal Drawing", "Acrylic Painting"];
  const locations = ["All", "Lusaka", "Kitwe", "Ndola", "Livingstone", "Kabwe", "Chipata", "Mongu"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Our Artists</h1>
          <p className="text-muted-foreground">Discover talented artists from across Zambia</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search artists..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((spec) => (
                    <SelectItem key={spec} value={spec.toLowerCase()}>{spec}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc.toLowerCase()}>{loc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-muted-foreground">Showing {artists.length} artists</p>
          <Select defaultValue="rating">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="followers">Most Followers</SelectItem>
              <SelectItem value="artworks">Most Artworks</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Artists Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : artists.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">No artists found.</div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {artists.map((artist) => (
            <Card key={artist.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={artist.profileImageUrl} />
                    <AvatarFallback>
                      {(artist.firstName?.[0] || '').toUpperCase()}{(artist.lastName?.[0] || '').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{artist.firstName} {artist.lastName}</h3>
                    {artist.isVerified && (
                      <Badge variant="default" className="h-5">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{artist.email}</p>
                  <Badge variant="outline" className="mb-3">{artist.role}</Badge>
                  {artist.bio && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{artist.bio}</p>
                  )}

                  <div className="flex gap-2 w-full mt-2">
                    <Button variant="outline" className="flex-1" asChild>
                      <a href={`/artist/${artist.id}`}>View Profile</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-8">
          <div className="flex gap-2">
            <Button variant="outline" disabled>Previous</Button>
            <Button variant="default">1</Button>
            <Button variant="outline">2</Button>
            <Button variant="outline">3</Button>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Artists;
