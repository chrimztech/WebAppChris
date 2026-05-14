import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, ShoppingCart, Heart, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { equipmentApi } from "@/services/api";
import { toast } from "sonner";

const Equipment = () => {
  const [equipment, setEquipment] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const response = await equipmentApi.getAll();
        if (response.success && response.data) {
          setEquipment(response.data);
        } else {
          setEquipment([]);
        }
      } catch (error) {
        toast.error("Failed to load equipment");
        setEquipment([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEquipment();
  }, []);

  const categories = ["All", "Paints", "Brushes", "Canvases", "Digital Art", "Sculpture", "Paper", "Easels", "Drawing Supplies"];
  const brands = ["All", "Winsor & Newton", "Da Vinci", "Blick", "Wacom", "Sculpture House", "Arches", "Mabef", "Liquitex"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Art Equipment & Supplies</h1>
          <p className="text-muted-foreground">Professional-grade art materials for every artist</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search equipment..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((brand) => (
                    <SelectItem key={brand} value={brand.toLowerCase()}>{brand}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="under-100">Under ZMW 100</SelectItem>
                  <SelectItem value="100-300">ZMW 100-300</SelectItem>
                  <SelectItem value="300-500">ZMW 300-500</SelectItem>
                  <SelectItem value="over-500">Over ZMW 500</SelectItem>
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
          <p className="text-muted-foreground">Showing {equipment.length} products</p>
          <Select defaultValue="popular">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Equipment Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : equipment.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            No equipment found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {equipment.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-square bg-muted">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                      <span className="text-4xl">🎨</span>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex gap-1">
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                  {item.inStock === false && (
                    <Badge className="absolute top-2 left-2" variant="secondary">
                      Out of Stock
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  {item.brand && <p className="text-sm text-muted-foreground mb-1">{item.brand}</p>}
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <Badge variant="outline" className="mb-3">{item.category}</Badge>

                  {item.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>
                  )}

                  {item.quantity != null && (
                    <p className="text-sm text-muted-foreground mb-3">
                      {item.quantity > 0 ? `${item.quantity} in stock` : 'Out of stock'}
                    </p>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">ZMW {Number(item.price).toLocaleString()}</span>
                    <Button disabled={item.inStock === false || item.quantity === 0}>
                      {item.inStock === false || item.quantity === 0 ? "Out of Stock" : "Add to Cart"}
                    </Button>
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

export default Equipment;
