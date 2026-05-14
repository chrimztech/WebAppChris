import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { userApi, artworkApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { MapPin, Mail, Phone, Calendar, Edit, Loader2, UserPlus } from 'lucide-react';

const ArtistProfilePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user: currentUser } = useAuth();
    const [artist, setArtist] = useState<any>(null);
    const [artworks, setArtworks] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'artworks' | 'about' | 'commissions'>('artworks');

    useEffect(() => {
        const fetchArtist = async () => {
            if (!id) return;

            setIsLoading(true);
            try {
                const [artistResponse, artworksResponse] = await Promise.all([
                    userApi.getById(parseInt(id)),
                    artworkApi.getByArtist(id)
                ]);

                if (artistResponse.success) {
                    setArtist(artistResponse.data);
                }

                if (artworksResponse.success && artworksResponse.data) {
                    setArtworks(artworksResponse.data);
                }
            } catch (error) {
                toast.error('Failed to load artist profile');
            } finally {
                setIsLoading(false);
            }
        };

        fetchArtist();
    }, [id]);

    const handleFollow = () => {
        toast.success(`You are now following ${artist?.firstName}!`);
    };

    const handleRequestCommission = () => {
        navigate(`/commissions?artist=${id}`);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (!artist) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-4 py-16 text-center">
                    <h1 className="text-2xl font-bold">Artist not found</h1>
                </div>
                <Footer />
            </div>
        );
    }

    const isOwnProfile = currentUser?.id === artist.id;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Profile Header */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/5 py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Avatar */}
                        <div className="w-40 h-40 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                            {artist.profileImageUrl ? (
                                <img src={artist.profileImageUrl} alt={artist.firstName} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-4xl font-bold text-muted-foreground">
                                    {artist.firstName?.charAt(0)}{artist.lastName?.charAt(0)}
                                </span>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2">
                                <h1 className="text-3xl font-bold">
                                    {artist.firstName} {artist.lastName}
                                </h1>
                                <Badge variant="secondary">Artist</Badge>
                            </div>

                            {artist.bio && (
                                <p className="text-muted-foreground mt-2 max-w-xl">{artist.bio}</p>
                            )}

                            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-sm text-muted-foreground">
                                {artist.location && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        {artist.location}
                                    </span>
                                )}
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    Joined {new Date(artist.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="flex gap-2 mt-6 justify-center md:justify-start">
                                {!isOwnProfile && (
                                    <>
                                        <Button onClick={handleFollow}>
                                            <UserPlus className="mr-2 h-4 w-4" />
                                            Follow
                                        </Button>
                                        <Button variant="outline" onClick={handleRequestCommission}>
                                            Request Commission
                                        </Button>
                                    </>
                                )}
                                {isOwnProfile && (
                                    <Link to="/settings">
                                        <Button variant="outline">
                                            <Edit className="mr-2 h-4 w-4" />
                                            Edit Profile
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 text-center">
                            <div>
                                <div className="text-2xl font-bold">{artworks.length}</div>
                                <div className="text-sm text-muted-foreground">Artworks</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">0</div>
                                <div className="text-sm text-muted-foreground">Followers</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">0</div>
                                <div className="text-sm text-muted-foreground">Sales</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="container mx-auto px-4 py-8">
                <div className="flex gap-4 border-b mb-8">
                    <button
                        className={`pb-2 px-4 ${activeTab === 'artworks' ? 'border-b-2 border-primary font-medium' : 'text-muted-foreground'}`}
                        onClick={() => setActiveTab('artworks')}
                    >
                        Artworks
                    </button>
                    <button
                        className={`pb-2 px-4 ${activeTab === 'about' ? 'border-b-2 border-primary font-medium' : 'text-muted-foreground'}`}
                        onClick={() => setActiveTab('about')}
                    >
                        About
                    </button>
                    <button
                        className={`pb-2 px-4 ${activeTab === 'commissions' ? 'border-b-2 border-primary font-medium' : 'text-muted-foreground'}`}
                        onClick={() => setActiveTab('commissions')}
                    >
                        Commissions
                    </button>
                </div>

                {/* Artworks Tab */}
                {activeTab === 'artworks' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {artworks.map((artwork: any) => (
                            <Link key={artwork.id} to={`/artwork/${artwork.id}`}>
                                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                                    <div className="aspect-square relative">
                                        <img
                                            src={artwork.imageUrl}
                                            alt={artwork.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <CardContent className="p-4">
                                        <h3 className="font-semibold truncate">{artwork.title}</h3>
                                        <p className="text-sm text-muted-foreground">ZMW {artwork.price?.toLocaleString()}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                        {artworks.length === 0 && (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                No artworks yet
                            </div>
                        )}
                    </div>
                )}

                {/* About Tab */}
                {activeTab === 'about' && (
                    <div className="max-w-2xl">
                        <Card>
                            <CardHeader>
                                <CardTitle>About {artist.firstName}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {artist.bio ? (
                                    <p>{artist.bio}</p>
                                ) : (
                                    <p className="text-muted-foreground">No bio available</p>
                                )}

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm">{artist.email}</span>
                                    </div>
                                    {artist.phoneNumber && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-sm">{artist.phoneNumber}</span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Commissions Tab */}
                {activeTab === 'commissions' && (
                    <div className="max-w-2xl">
                        <Card>
                            <CardHeader>
                                <CardTitle>Commission Info</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    This artist accepts commissions. Click "Request Commission" to start a request.
                                </p>
                                <Button className="mt-4" onClick={handleRequestCommission}>
                                    Request Commission
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default ArtistProfilePage;
