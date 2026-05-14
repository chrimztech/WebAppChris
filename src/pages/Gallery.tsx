import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SearchBar } from "@/components/search/SearchBar";
import { ImageGallery } from "@/components/gallery/ImageGallery";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { StarRating } from "@/components/reviews/StarRating";
import { artworkApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { Artwork } from '@/types';
import { Search, Grid, List, Heart, Eye, Loader2, SlidersHorizontal } from "lucide-react";
import { toast } from 'sonner';

const ARTWORK_CATEGORIES = ["Painting", "Digital Art", "Photography", "Sculpture", "Drawing"];

const Gallery = () => {
  const { user } = useAuth();
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('createdAt');
  const [sortOrder, setSortOrder] = useState<string>('desc');

  useEffect(() => {
    loadArtworks();
  }, [selectedCategory, sortBy, sortOrder, searchQuery]);

  const loadArtworks = async () => {
    setIsLoading(true);
    try {
      const response = await artworkApi.getAll({
        category: selectedCategory || undefined,
        search: searchQuery || undefined,
        sortBy: sortBy as any,
        sortOrder: sortOrder as any,
      });
      if (response.data) {
        const pageData = response.data as any;
        setArtworks(pageData.content ?? (Array.isArray(pageData) ? pageData : []));
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to load artworks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string, category?: string) => {
    setSearchQuery(query);
    if (category) setSelectedCategory(category);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSortBy('createdAt');
    setSortOrder('desc');
  };

  // Group images for gallery view
  const artworkImages = artworks.map(a => a.imageUrl);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Art Gallery</h1>
          <p className="text-muted-foreground">Discover unique artworks from talented artists across Zambia</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="space-y-4">
              <SearchBar
                onSearch={handleSearch}
                categories={ARTWORK_CATEGORIES}
                placeholder="Search artworks by title, description, or artist..."
                showCategoryFilter
              />
              
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Sort by:</span>
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="createdAt">Newest</SelectItem>
                    <SelectItem value="price">Price</SelectItem>
                    <SelectItem value="views">Most Viewed</SelectItem>
                    <SelectItem value="likes">Most Liked</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortOrder} onValueChange={setSortOrder}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="desc">Descending</SelectItem>
                    <SelectItem value="asc">Ascending</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2 ml-auto">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        )}

        {/* Artwork Display */}
        {!isLoading && (
          <>
            {viewMode === 'grid' && artworks.length > 0 && (
              <ImageGallery images={artworkImages} artworkTitles={artworks.map(a => a.title)} />
            )}

            {viewMode === 'list' && (
              <div className="space-y-4">
                {artworks.map((artwork) => (
                  <Card key={artwork.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 aspect-square relative">
                          <img
                            src={artwork.imageUrl}
                            alt={artwork.title}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 left-2">{artwork.category}</Badge>
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-xl font-bold">{artwork.title}</h3>
                              <p className="text-muted-foreground mt-1">{artwork.description}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-primary">ZMW {artwork.price.toLocaleString()}</p>
                              <div className="flex items-center justify-end gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Eye className="h-4 w-4" />
                                  {artwork.views}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Heart className="h-4 w-4" />
                                  {artwork.likes}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <Button asChild>
                              <Link to={`/artwork/${artwork.id}`}>View Details</Link>
                            </Button>
                            {user && (
                              <FavoriteButton artworkId={artwork.id} />
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!isLoading && artworks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No artworks found</p>
            <Button className="mt-4" onClick={handleClearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
