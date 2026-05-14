import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, MessageSquare, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useCommissions } from "@/hooks/useCommissions";
import { commissionApi, userApi } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Commissions = () => {
  const { user } = useAuth();
  const { commissions: rawCommissions, isLoading: isCommissionsLoading, fetchCommissions } = useCommissions();
  const [availableArtists, setAvailableArtists] = useState<any[]>([]);
  const [isArtistsLoading, setIsArtistsLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [selectedArtistId, setSelectedArtistId] = useState('');
  const [artworkType, setArtworkType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      const filters = user.role === 'ARTIST'
        ? { artistId: user.id.toString() }
        : { customerId: user.id.toString() };
      fetchCommissions(filters);
    }
    const fetchArtists = async () => {
      try {
        const response = await userApi.getArtists();
        const artistsData = response.success ? response.data : (response.data || response);
        setAvailableArtists(Array.isArray(artistsData) ? artistsData : []);
      } catch (error) {
        toast.error("Failed to load artists");
      } finally {
        setIsArtistsLoading(false);
      }
    };
    fetchArtists();
  }, [fetchCommissions, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to submit a commission request");
      return;
    }
    if (!title.trim() || !budget) {
      toast.error("Title and budget are required");
      return;
    }
    if (!selectedArtistId) {
      toast.error("Please select an artist");
      return;
    }
    setIsSubmitting(true);
    try {
      await commissionApi.create({
        title: title.trim(),
        description: description.trim(),
        budget: parseFloat(budget),
        artistId: selectedArtistId,
        customerId: user.id.toString(),
      });
      toast.success("Commission request submitted successfully!");
      setTitle('');
      setBudget('');
      setDescription('');
      setSelectedArtistId('');
      setArtworkType('');
      fetchCommissions();
    } catch (error: any) {
      toast.error(error.message || "Failed to submit commission request");
    } finally {
      setIsSubmitting(false);
    }
  };

  const myCommissions = rawCommissions;

  const getStatusBadgeVariant = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'secondary';
      case 'ACCEPTED':
      case 'IN_PROGRESS':
        return 'default';
      case 'COMPLETED':
        return 'outline';
      case 'CANCELLED':
      case 'REJECTED':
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Custom Commissions</h1>
          <p className="text-muted-foreground">Request unique artwork tailored to your vision</p>
        </div>

        <Tabs defaultValue="my-commissions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="my-commissions">My Commissions</TabsTrigger>
            <TabsTrigger value="request">Request Commission</TabsTrigger>
            <TabsTrigger value="browse-artists">Browse Artists</TabsTrigger>
          </TabsList>

          <TabsContent value="my-commissions" className="space-y-6">
            {isCommissionsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : myCommissions.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">No commissions found.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCommissions.map((commission: any) => (
                  <Card key={commission.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{commission.title || 'Commission'}</CardTitle>
                        <Badge variant={getStatusBadgeVariant(commission.status)}>
                          {commission.status?.replace('_', ' ')}
                        </Badge>
                      </div>
                      <CardDescription>
                        Artist ID: {commission.artistId}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Budget:</span>
                          <span className="font-medium">{formatCurrency(commission.budget || 0)}</span>
                        </div>
                        {commission.artworkId && (
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Artwork ID:</span>
                            <span className="font-medium">{commission.artworkId}</span>
                          </div>
                        )}
                        {commission.referenceNumber && (
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Reference:</span>
                            <span className="font-medium text-xs">{commission.referenceNumber}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Created:</span>
                          <span className="font-medium">
                            {commission.createdAt ? formatDate(commission.createdAt) : 'N/A'}
                          </span>
                        </div>
                        {commission.description && (
                          <p className="text-sm text-muted-foreground pt-2 border-t">
                            {commission.description}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="request" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Request a Commission</CardTitle>
                <CardDescription>Fill out the form below to request custom artwork</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Title</label>
                      <Input
                        placeholder="What would you like commissioned?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Budget (ZMW)</label>
                      <Input
                        type="number"
                        placeholder="Your budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <Textarea
                      placeholder="Describe your vision, style, requirements..."
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Artist</label>
                      <Select value={selectedArtistId} onValueChange={setSelectedArtistId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an artist" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableArtists.map((artist: any) => (
                            <SelectItem key={artist.id} value={String(artist.id)}>
                              {artist.firstName} {artist.lastName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Artwork Type</label>
                      <Select value={artworkType} onValueChange={setArtworkType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="portrait">Portrait</SelectItem>
                          <SelectItem value="landscape">Landscape</SelectItem>
                          <SelectItem value="abstract">Abstract</SelectItem>
                          <SelectItem value="digital">Digital Art</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting...</> : "Submit Commission Request"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="browse-artists" className="space-y-6">
            {isArtistsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : availableArtists.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">No artists available.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableArtists.map((artist: any) => (
                  <Card key={artist.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{artist.firstName} {artist.lastName}</CardTitle>
                      <CardDescription>{artist.email}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Artist available for commissions
                      </p>
                      <Button className="w-full mt-4">Request Commission</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default Commissions;
