import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ShoppingBag,
  Star,
  Heart,
  Eye,
  Filter,
  Search,
  Grid,
  List,
  ShoppingCart,
  Package,
  Truck,
  CreditCard,
  Tag,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  RefreshCw,
  Download,
  Upload,
  Settings,
  BarChart3,
  PieChart,
  Activity,
  Plus,
  Minus,
  X,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  SlidersHorizontal,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  Edit
} from "lucide-react";

const categories = [
  { id: "paints", name: "Paints & Pigments", count: 45, icon: "🎨" },
  { id: "brushes", name: "Brushes & Tools", count: 78, icon: "🖌️" },
  { id: "canvases", name: "Canvases & Surfaces", count: 56, icon: "🖼️" },
  { id: "drawing", name: "Drawing Supplies", count: 89, icon: "✏️" },
  { id: "easels", name: "Easels & Furniture", count: 34, icon: "🪑" },
  { id: "sculpting", name: "Sculpting Tools & Clay", count: 42, icon: "🏺" },
  { id: "digital", name: "Digital Art Tablets", count: 23, icon: "📱" },
  { id: "books", name: "Art Books & Resources", count: 67, icon: "📚" },
  { id: "framing", name: "Framing & Preservation", count: 38, icon: "🖼️" },
  { id: "gifts", name: "Gift Cards", count: 12, icon: "🎁" }
];

const products = [
  {
    id: "PRD-001",
    name: "Professional Oil Paint Set - 24 Colors",
    category: "paints",
    price: 450,
    originalPrice: 520,
    currency: "ZMW",
    rating: 4.8,
    reviews: 124,
    stock: 45,
    sold: 234,
    image: "🎨",
    seller: "Art Supplies Zambia",
    badge: "Best Seller",
    description: "High-quality oil paints with excellent pigmentation and smooth consistency."
  },
  {
    id: "PRD-002",
    name: "Premium Brush Set - 12 Pieces",
    category: "brushes",
    price: 280,
    originalPrice: 320,
    currency: "ZMW",
    rating: 4.6,
    reviews: 89,
    stock: 67,
    sold: 156,
    image: "🖌️",
    seller: "Creative Tools Co.",
    badge: "Popular",
    description: "Professional-grade brushes for oil, acrylic, and watercolor painting."
  },
  {
    id: "PRD-003",
    name: "Stretched Canvas - 24x36 inches",
    category: "canvases",
    price: 180,
    originalPrice: 200,
    currency: "ZMW",
    rating: 4.7,
    reviews: 67,
    stock: 89,
    sold: 312,
    image: "🖼️",
    seller: "Canvas World",
    badge: "Value Pack",
    description: "Pre-stretched canvas with acid-free primer, ready to paint."
  },
  {
    id: "PRD-004",
    name: "Graphic Drawing Tablet - 10x6 inches",
    category: "digital",
    price: 1200,
    originalPrice: 1500,
    currency: "ZMW",
    rating: 4.9,
    reviews: 203,
    stock: 23,
    sold: 89,
    image: "📱",
    seller: "Digital Art Hub",
    badge: "Top Rated",
    description: "Pressure-sensitive tablet with 8192 levels of pressure sensitivity."
  },
  {
    id: "PRD-005",
    name: "Wooden Easel - Adjustable",
    category: "easels",
    price: 350,
    originalPrice: 400,
    currency: "ZMW",
    rating: 4.5,
    reviews: 45,
    stock: 34,
    sold: 78,
    image: "🪑",
    seller: "Furniture Plus",
    badge: "Sturdy",
    description: "Solid wood easel with adjustable height and angle."
  },
  {
    id: "PRD-006",
    name: "Sculpting Clay - 5kg",
    category: "sculpting",
    price: 120,
    originalPrice: 140,
    currency: "ZMW",
    rating: 4.4,
    reviews: 56,
    stock: 78,
    sold: 145,
    image: "🏺",
    seller: "Clay Masters",
    badge: "Air Dry",
    description: "Professional-grade sculpting clay that air dries without firing."
  }
];

const cartItems = [
  {
    id: "PRD-001",
    name: "Professional Oil Paint Set - 24 Colors",
    price: 450,
    quantity: 2,
    image: "🎨"
  },
  {
    id: "PRD-003",
    name: "Stretched Canvas - 24x36 inches",
    price: 180,
    quantity: 3,
    image: "🖼️"
  }
];

const orders = [
  {
    id: "ORD-001",
    date: "2024-03-15",
    items: 3,
    total: 1260,
    status: "delivered",
    tracking: "TRK123456789"
  },
  {
    id: "ORD-002",
    date: "2024-03-10",
    items: 2,
    total: 890,
    status: "shipped",
    tracking: "TRK987654321"
  },
  {
    id: "ORD-003",
    date: "2024-03-05",
    items: 5,
    total: 2100,
    status: "processing",
    tracking: "-"
  }
];

export default function EquipmentStore() {
  const [activeTab, setActiveTab] = useState("shop");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("popular");
  const [cartOpen, setCartOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-green-100 text-green-800";
      case "shipped": return "bg-blue-100 text-blue-800";
      case "processing": return "bg-yellow-100 text-yellow-800";
      case "pending": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Art Equipment Store</h1>
              <p className="text-gray-600 mt-1">Professional art supplies and equipment</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2 relative" onClick={() => setCartOpen(!cartOpen)}>
                <ShoppingCart className="h-4 w-4" />
                Cart
                {cartItems.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cartItems.length}
                  </Badge>
                )}
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Sell Equipment
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold">484</p>
                </div>
                <Package className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Categories</p>
                  <p className="text-2xl font-bold">{categories.length}</p>
                </div>
                <Tag className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Sales</p>
                  <p className="text-2xl font-bold">ZMW 125K</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Sellers</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
                <ShoppingBag className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger value="shop" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Shop
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Package className="h-4 w-4 mr-2" />
              My Orders
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BarChart3 className="h-4 w-4 mr-2" />
              Inventory
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Activity className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Shop Tab */}
          <TabsContent value="shop" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Categories Sidebar */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button 
                      variant={selectedCategory === null ? "default" : "ghost"} 
                      className="w-full justify-start"
                      onClick={() => setSelectedCategory(null)}
                    >
                      All Categories
                    </Button>
                    {categories.map((category) => (
                      <Button 
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"} 
                        className="w-full justify-start"
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span className="mr-2">{category.icon}</span>
                        {category.name}
                        <Badge variant="outline" className="ml-auto">{category.count}</Badge>
                      </Button>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Price Range</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="Min" className="w-full p-2 border rounded" />
                      <span>-</span>
                      <input type="number" placeholder="Max" className="w-full p-2 border rounded" />
                    </div>
                    <Button className="w-full">Apply Filter</Button>
                  </CardContent>
                </Card>
              </div>

              {/* Products Grid */}
              <div className="lg:col-span-3 space-y-4">
                {/* Toolbar */}
                <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input 
                        type="text" 
                        placeholder="Search products..." 
                        className="pl-10 pr-4 py-2 border rounded-lg w-64"
                      />
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="p-2 border rounded-lg"
                      title="Sort products by"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant={viewMode === "grid" ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant={viewMode === "list" ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Products */}
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <Card key={product.id} className="hover:shadow-lg transition-shadow">
                        <div className="aspect-square bg-gradient-to-br from-purple-100 to-purple-200 rounded-t-lg flex items-center justify-center text-6xl">
                          {product.image}
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <Badge className="bg-purple-100 text-purple-800">{product.badge}</Badge>
                            <Button variant="ghost" size="sm">
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
                          <p className="text-sm text-gray-500 mb-2">{product.seller}</p>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <span className="text-sm font-medium ml-1">{product.rating}</span>
                            </div>
                            <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-lg font-bold text-gray-900">ZMW {product.price}</p>
                              {product.originalPrice > product.price && (
                                <p className="text-sm text-gray-500 line-through">ZMW {product.originalPrice}</p>
                              )}
                            </div>
                            <Button size="sm">
                              <ShoppingCart className="h-4 w-4 mr-1" />
                              Add
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredProducts.map((product) => (
                      <Card key={product.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                              {product.image}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                                <Badge className="bg-purple-100 text-purple-800">{product.badge}</Badge>
                              </div>
                              <p className="text-sm text-gray-500 mb-2">{product.seller}</p>
                              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                  <span className="text-sm font-medium ml-1">{product.rating}</span>
                                  <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
                                </div>
                                <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                                <span className="text-sm text-gray-500">Sold: {product.sold}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-gray-900">ZMW {product.price}</p>
                              {product.originalPrice > product.price && (
                                <p className="text-sm text-gray-500 line-through">ZMW {product.originalPrice}</p>
                              )}
                              <Button className="mt-2">
                                <ShoppingCart className="h-4 w-4 mr-1" />
                                Add to Cart
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>Track your orders and deliveries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Order ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Items</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Total</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Tracking</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{order.id}</td>
                          <td className="py-3 px-4 text-gray-600">{order.date}</td>
                          <td className="py-3 px-4 text-gray-600">{order.items} items</td>
                          <td className="py-3 px-4 font-semibold">ZMW {order.total.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{order.tracking}</td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Inventory Management</CardTitle>
                    <CardDescription>Manage your product listings</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Product</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Stock</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Sold</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 5).map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-xl">
                                {product.image}
                              </div>
                              <span className="font-medium">{product.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {product.price}</td>
                          <td className="py-3 px-4">
                            <span className={product.stock < 20 ? "text-red-600" : "text-gray-600"}>
                              {product.stock}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{product.sold}</td>
                          <td className="py-3 px-4">
                            <Badge className={product.stock > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                              {product.stock > 0 ? "In Stock" : "Out of Stock"}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold">ZMW 125K</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Products Sold</p>
                      <p className="text-2xl font-bold">1,234</p>
                    </div>
                    <Package className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg. Order Value</p>
                      <p className="text-2xl font-bold">ZMW 890</p>
                    </div>
                    <CreditCard className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Customer Rating</p>
                      <p className="text-2xl font-bold">4.7</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
                <CardDescription>Best performing products by sales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.slice(0, 5).map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                          {index + 1}
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                          {product.image}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-500">{product.seller}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{product.sold} sold</p>
                        <p className="text-sm text-gray-500">ZMW {(product.price * product.sold).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Cart Sidebar */}
        {cartOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setCartOpen(false)}>
            <div className="absolute right-0 top-0 h-full w-96 bg-white shadow-xl p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Shopping Cart</h2>
                <Button variant="ghost" size="sm" onClick={() => setCartOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                      {item.image}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-sm text-gray-500">ZMW {item.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-medium">{item.quantity}</span>
                      <Button variant="outline" size="sm">
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">Total</span>
                  <span className="text-xl font-bold">ZMW {cartTotal.toLocaleString()}</span>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
