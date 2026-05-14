import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Clock, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { exhibitionApi } from "@/services/api";
import { toast } from "sonner";

const formatDate = (val: any) => {
  if (!val) return '';
  if (Array.isArray(val)) {
    // Jackson array format: [year, month, day, hour, min, sec]
    const [y, m, d] = val;
    return new Date(y, m - 1, d).toLocaleDateString();
  }
  return new Date(val).toLocaleDateString();
};

interface ExhibitionCardProps {
  exhibition: any;
  badge: string;
  badgeVariant: 'default' | 'secondary' | 'outline' | 'destructive';
  gradient: string;
  emoji: string;
  dim?: boolean;
  children: React.ReactNode;
}

const ExhibitionCard: React.FC<ExhibitionCardProps> = ({
  exhibition, badge, badgeVariant, gradient, emoji, dim = false, children,
}) => (
  <Card className={`overflow-hidden hover:shadow-lg transition-shadow ${dim ? 'opacity-75' : ''}`}>
    <div className="relative aspect-video bg-muted">
      {exhibition.imageUrl ? (
        <img src={exhibition.imageUrl} alt={exhibition.title} className="w-full h-full object-cover" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <span className="text-4xl">{emoji}</span>
        </div>
      )}
      <Badge variant={badgeVariant} className="absolute top-2 left-2">{badge}</Badge>
    </div>
    <CardContent className="p-6">
      <h3 className="font-semibold text-xl mb-2">{exhibition.title}</h3>
      {exhibition.curator && (
        <p className="text-sm text-muted-foreground mb-3">Curated by {exhibition.curator}</p>
      )}
      {exhibition.description && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{exhibition.description}</p>
      )}
      <div className="space-y-2 mb-4">
        {exhibition.location && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span>{exhibition.location}</span>
          </div>
        )}
        {(exhibition.startDate || exhibition.endDate) && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span>
              {formatDate(exhibition.startDate)}
              {exhibition.endDate ? ` – ${formatDate(exhibition.endDate)}` : ''}
            </span>
          </div>
        )}
      </div>
      {children}
    </CardContent>
  </Card>
);

const Exhibitions = () => {
  const [currentExhibitions, setCurrentExhibitions] = useState<any[]>([]);
  const [upcomingExhibitions, setUpcomingExhibitions] = useState<any[]>([]);
  const [pastExhibitions, setPastExhibitions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExhibitions = async () => {
      try {
        const response = await exhibitionApi.getAll();
        if (response.success && response.data) {
          const exhibitions = response.data;
          setCurrentExhibitions(exhibitions.filter((e: any) => e.status === 'ONGOING'));
          setUpcomingExhibitions(exhibitions.filter((e: any) => e.status === 'UPCOMING'));
          setPastExhibitions(exhibitions.filter((e: any) => e.status === 'COMPLETED'));
        } else {
          setCurrentExhibitions([]);
          setUpcomingExhibitions([]);
          setPastExhibitions([]);
        }
      } catch (error) {
        toast.error("Failed to load exhibitions");
        setCurrentExhibitions([]);
        setUpcomingExhibitions([]);
        setPastExhibitions([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExhibitions();
  }, []);



  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Art Exhibitions</h1>
          <p className="text-muted-foreground">Explore current, upcoming, and past exhibitions</p>
        </div>

        <Tabs defaultValue="current" className="space-y-6">
          <TabsList>
            <TabsTrigger value="current">Current ({currentExhibitions.length})</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming ({upcomingExhibitions.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastExhibitions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-6">
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : currentExhibitions.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">No current exhibitions found.</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {currentExhibitions.map((exhibition) => (
                  <ExhibitionCard key={exhibition.id} exhibition={exhibition} badge="Ongoing" badgeVariant="default" gradient="from-purple-100 to-pink-100" emoji="🖼️">
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">View Details</Button>
                      <Button className="flex-1">Visit Exhibition</Button>
                    </div>
                  </ExhibitionCard>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-6">
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : upcomingExhibitions.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">No upcoming exhibitions found.</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {upcomingExhibitions.map((exhibition) => (
                  <ExhibitionCard key={exhibition.id} exhibition={exhibition} badge="Upcoming" badgeVariant="secondary" gradient="from-blue-100 to-green-100" emoji="📅">
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">View Details</Button>
                      <Button className="flex-1">Set Reminder</Button>
                    </div>
                  </ExhibitionCard>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : pastExhibitions.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">No past exhibitions found.</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {pastExhibitions.map((exhibition) => (
                  <ExhibitionCard key={exhibition.id} exhibition={exhibition} badge="Past" badgeVariant="outline" gradient="from-gray-100 to-gray-200" emoji="📚" dim>
                    <Button variant="outline" className="w-full">View Archive</Button>
                  </ExhibitionCard>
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

export default Exhibitions;
