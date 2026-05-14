import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  TrendingUp,
  DollarSign,
  Eye,
  Heart,
  ShoppingBag,
  Upload,
  Settings,
  Calendar,
  MessageSquare,
  Loader2,
  Trash2
} from "lucide-react";
import { useState, useEffect } from "react";
import ArtworkUploadModal from "@/components/ArtworkUploadModal";
import { ArtistEarnings } from "@/components/dashboard/ArtistEarnings";
import { useAuth } from "@/contexts/AuthContext";
import { analyticsApi, artworkApi, commissionApi, orderApi } from "@/services/api";
import { toast } from "sonner";

const ArtistDashboard = () => {
  const { user } = useAuth();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Stats from backend
  const [stats, setStats] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalSales: 0,
    pendingCommissions: 0,
    activeCommissions: 0,
    totalArtworks: 0,
    totalRevenue: 0,
  });

  const [recentSales, setRecentSales] = useState<any[]>([]);
  const [topArtworks, setTopArtworks] = useState<any[]>([]);
  const [allArtworks, setAllArtworks] = useState<any[]>([]);
  const [commissions, setCommissions] = useState<any[]>([]);

  const getUserInitials = () => {
    if (!user) return 'JD';
    return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || 'JD';
  };

  const getUserName = () => {
    if (!user) return 'John Doe';
    return `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Artist';
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      try {
        setLoading(true);
        setError(null);

        // Fetch artist stats from backend
        const statsResponse = await analyticsApi.getArtistStats(String(user.id));
        if (statsResponse.success && statsResponse.data) {
          const data = statsResponse.data;
          setStats({
            totalViews: data.totalViews || 0,
            totalLikes: data.totalLikes || 0,
            totalSales: data.totalSales || 0,
            pendingCommissions: data.pendingCommissions || 0,
            activeCommissions: data.activeCommissions || 0,
            totalArtworks: data.totalArtworks || 0,
            totalRevenue: data.totalRevenue ? Number(data.totalRevenue) : 0,
          });
        }

        // Fetch artist's artworks (paginated)
        const artworksResponse = await artworkApi.getAll({ artistId: String(user.id), size: 50 });
        if (artworksResponse.success && artworksResponse.data) {
          const raw = artworksResponse.data as any;
          const all: any[] = raw?.content ?? (Array.isArray(raw) ? raw : []);
          setAllArtworks(all);
          const sortedArtworks = [...all]
            .sort((a, b) => (b.views || 0) - (a.views || 0))
            .slice(0, 5);
          setTopArtworks(sortedArtworks);
        }

        // Fetch artist's commissions
        const commissionsResponse = await commissionApi.getAll({ artistId: String(user.id) });
        if (commissionsResponse.success && commissionsResponse.data) {
          const data: any[] = Array.isArray(commissionsResponse.data) ? commissionsResponse.data : [];
          const sortedCommissions = [...data]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);
          setCommissions(sortedCommissions);
        }

        // Fetch this artist's recent orders
        const ordersResponse = await orderApi.getUserOrders(String(user.id));
        if (ordersResponse.success && ordersResponse.data) {
          const data: any[] = Array.isArray(ordersResponse.data) ? ordersResponse.data : [];
          const sorted = [...data]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);
          setRecentSales(sorted);
        }

      } catch (err: any) {
        console.error('Error fetching artist dashboard data:', err);
        setError(err.message || 'Failed to load dashboard data');
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'secondary';
      case 'accepted':
      case 'completed':
      case 'paid':
        return 'default';
      case 'in_progress':
      case 'processing':
        return 'outline';
      case 'rejected':
      case 'cancelled':
      case 'refunded':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading dashboard...</span>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center h-64 text-red-500">
            <p className="text-lg font-semibold">Error loading dashboard</p>
            <p className="text-sm">{error}</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Try Again
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Artist Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {getUserName()}</p>
          </div>
          <Button onClick={() => setIsUploadModalOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Artwork
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Across all artworks</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLikes.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From your community</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalSales}</div>
              <p className="text-xs text-muted-foreground">Artworks sold</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">Lifetime earnings</p>
            </CardContent>
          </Card>
        </div>

        {/* Commission Stats */}
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Commissions</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingCommissions}</div>
              <p className="text-xs text-muted-foreground">Awaiting your response</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Commissions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeCommissions}</div>
              <p className="text-xs text-muted-foreground">Currently in progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="artworks">Artworks</TabsTrigger>
            <TabsTrigger value="commissions">Commissions</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Recent Sales */}
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                  <CardDescription>Your latest artwork sales</CardDescription>
                </CardHeader>
                <CardContent>
                  {recentSales.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No sales yet
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {recentSales.map((sale) => (
                        <div key={sale.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                          <div>
                            <p className="font-medium">
                              Order #{sale.orderNumber?.slice(-6) || sale.id}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {formatDate(sale.createdAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{formatCurrency(sale.totalAmount)}</p>
                            <Badge variant={getStatusBadgeVariant(sale.status)}>
                              {sale.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Top Artworks */}
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Top Artworks</CardTitle>
                  <CardDescription>Your best performing pieces</CardDescription>
                </CardHeader>
                <CardContent>
                  {topArtworks.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No artworks yet
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {topArtworks.map((artwork, index) => (
                        <div key={artwork.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium">{artwork.title || 'Untitled'}</p>
                              <p className="text-sm text-muted-foreground">
                                {artwork.views || 0} views • {artwork.likes || 0} likes
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{formatCurrency(artwork.price || 0)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Active Commissions */}
            <Card>
              <CardHeader>
                <CardTitle>Active Commissions</CardTitle>
                <CardDescription>Your current commission work</CardDescription>
              </CardHeader>
              <CardContent>
                {commissions.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No active commissions
                  </p>
                ) : (
                  <div className="space-y-4">
                    {commissions.map((commission) => (
                      <div key={commission.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                        <div>
                          <p className="font-medium">
                            {commission.title || `Commission #${commission.id?.slice(-6)}`}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Created: {formatDate(commission.createdAt)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatCurrency(commission.budget || 0)}</p>
                          <Badge variant={getStatusBadgeVariant(commission.status)}>
                            {commission.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Artworks Tab */}
          <TabsContent value="artworks">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Your Artworks</CardTitle>
                  <CardDescription>Manage your artwork portfolio ({allArtworks.length} total)</CardDescription>
                </div>
                <Button onClick={() => setIsUploadModalOpen(true)}>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Artwork
                </Button>
              </CardHeader>
              <CardContent>
                {allArtworks.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No artworks uploaded yet</p>
                    <Button onClick={() => setIsUploadModalOpen(true)}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Your First Artwork
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {allArtworks.map((artwork) => (
                      <Card key={artwork.id} className="overflow-hidden">
                        {artwork.imageUrl && (
                          <div className="aspect-video bg-muted overflow-hidden">
                            <img
                              src={artwork.imageUrl}
                              alt={artwork.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">{artwork.title || 'Untitled'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          {artwork.description && (
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                              {artwork.description}
                            </p>
                          )}
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm">{formatCurrency(artwork.price || 0)}</span>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                              <span>{artwork.views || 0} views</span>
                              <span>{artwork.likes || 0} likes</span>
                            </div>
                          </div>
                          <Badge variant="outline" className="mt-2 text-xs">{artwork.category}</Badge>
                          <div className="flex gap-2 mt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1"
                              onClick={() => window.location.href = `/artwork/${artwork.id}`}
                            >
                              View
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={async () => {
                                try {
                                  await artworkApi.delete(artwork.id);
                                  setAllArtworks(prev => prev.filter(a => a.id !== artwork.id));
                                  toast.success('Artwork deleted');
                                } catch (e: any) {
                                  toast.error(e.message || 'Failed to delete artwork');
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Commissions Tab */}
          <TabsContent value="commissions">
            <Card>
              <CardHeader>
                <CardTitle>All Commissions</CardTitle>
                <CardDescription>Track your commission work</CardDescription>
              </CardHeader>
              <CardContent>
                {commissions.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No commissions yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {commissions.map((commission) => (
                      <Card key={commission.id}>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">
                                {commission.title || `Commission #${commission.id?.slice(-6)}`}
                              </CardTitle>
                              <CardDescription>
                                {commission.description?.slice(0, 100)}...
                              </CardDescription>
                            </div>
                            <Badge variant={getStatusBadgeVariant(commission.status)}>
                              {commission.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-2 md:grid-cols-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Budget</p>
                              <p className="font-semibold">{formatCurrency(commission.budget || 0)}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Created</p>
                              <p className="font-semibold">{formatDate(commission.createdAt)}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Deadline</p>
                              <p className="font-semibold">
                                {commission.deadline ? formatDate(commission.deadline) : 'Not set'}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings">
            <ArtistEarnings />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />

      <ArtworkUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={() => {
          // Refresh data after upload
          window.location.reload();
        }}
      />
    </div>
  );
};

export default ArtistDashboard;
