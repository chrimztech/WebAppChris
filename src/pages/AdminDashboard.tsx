import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Shield,
  Settings,
  BarChart3,
  FileText,
  MessageSquare,
  Flag,
  Loader2
} from "lucide-react";
import { useState, useEffect } from "react";
import { Upload, Trash2, Plus } from "lucide-react";
import ArtworkUploadModal from "@/components/ArtworkUploadModal";
import { Input } from "@/components/ui/input";
import { analyticsApi, userApi, commissionApi, orderApi, classApi, equipmentApi, exhibitionApi } from "@/services/api";
import { toast } from "sonner";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeArtists: 0,
    totalTransactions: 0,
    platformRevenue: 0,
    pendingApprovals: 0,
    activeDisputes: 0,
    newUsersToday: 0,
    transactionsToday: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [subscriptionStats, setSubscriptionStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [classes, setClasses] = useState<any[]>([]);
  const [equipment, setEquipment] = useState<any[]>([]);
  const [exhibitions, setExhibitions] = useState<any[]>([]);

  const [newClass, setNewClass] = useState({ title: '', instructorId: '', price: '', capacity: '20', category: '', description: '' });
  const [newEquipment, setNewEquipment] = useState({ name: '', brand: '', price: '', category: '', description: '', quantity: '1' });
  const [newExhibition, setNewExhibition] = useState({ title: '', location: '', curator: '', startDate: '', endDate: '', status: 'UPCOMING' });

  const handleUploadSuccess = (newArtwork: any) => {
    setIsUploadModalOpen(false);
    toast.success('Artwork uploaded successfully!');
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all data in parallel
        const [statsRes, usersRes, commissionsRes, ordersRes, classesRes, equipRes, exhibRes] = await Promise.all([
          analyticsApi.getAdminStats(),
          userApi.getRecentUsers(),
          commissionApi.getAll({ status: 'PENDING' }),
          orderApi.getAll(),
          classApi.getAll(),
          equipmentApi.getAll(),
          exhibitionApi.getAll(),
        ]);

        if (statsRes.success && statsRes.data) {
          const data = statsRes.data;
          setStats({
            totalUsers: data.totalUsers || 0,
            activeArtists: data.activeArtists || 0,
            totalTransactions: data.totalTransactions || 0,
            platformRevenue: data.platformRevenue ? Number(data.platformRevenue) : 0,
            pendingApprovals: data.pendingCommissions || 0,
            activeDisputes: data.activeDisputes || 0,
            newUsersToday: data.newUsersToday || 0,
            transactionsToday: data.transactionsToday || 0
          });
        }

        if (usersRes.success && usersRes.data) {
          setRecentUsers(usersRes.data.slice(0, 4));
        }

        if (commissionsRes.success && commissionsRes.data) {
          const pendingComms = commissionsRes.data.slice(0, 4).map((c: any) => ({
            id: c.id,
            type: "Commission",
            title: c.title,
            artist: `Artist ${c.artistId}`,
            submitted: new Date(c.createdAt).toISOString().split('T')[0]
          }));
          setPendingApprovals(pendingComms);
        }

        // For disputes, we'll use orders with issues (pending/refunded status)
        if (ordersRes.success && ordersRes.data) {
          const disputeOrders = ordersRes.data.filter((o: any) =>
            o.status === 'REFUNDED' || o.status === 'CANCELLED'
          ).slice(0, 3);
          setDisputes(disputeOrders.map((o: any) => ({
            id: o.id,
            type: "Order Issue",
            buyer: `Customer ${o.userId}`,
            artist: "N/A",
            amount: Number(o.totalAmount),
            status: o.status.toLowerCase()
          })));
        }

        if (classesRes.success && classesRes.data) {
          setClasses(Array.isArray(classesRes.data) ? classesRes.data : Array.from(classesRes.data as any));
        }
        if (equipRes.success && equipRes.data) {
          setEquipment(Array.isArray(equipRes.data) ? equipRes.data : Array.from(equipRes.data as any));
        }
        if (exhibRes.success && exhibRes.data) {
          setExhibitions(Array.isArray(exhibRes.data) ? exhibRes.data : Array.from(exhibRes.data as any));
        }

        // Calculate subscription stats from user roles
        if (statsRes.success && statsRes.data) {
          const total = statsRes.data.totalUsers || 1;
          const artists = statsRes.data.activeArtists || 0;
          const customers = statsRes.data.totalCustomers || 0;
          const freeUsers = total - artists - customers;

          setSubscriptionStats([
            { tier: "Free", count: freeUsers, percentage: Math.round((freeUsers / total) * 100) },
            { tier: "Basic", count: customers, percentage: Math.round((customers / total) * 100) },
            { tier: "Professional", count: artists, percentage: Math.round((artists / total) * 100) }
          ]);
        }

      } catch (err: any) {
        console.error("Error fetching admin dashboard data:", err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Platform Overview & Management</p>
              <Badge variant="default" className="mt-1">
                <Shield className="h-3 w-3 mr-1" />
                Super Admin
              </Badge>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setIsUploadModalOpen(true)}>
              <Upload className="mr-2 h-4 w-4" />
              Upload Artwork
            </Button>
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Platform Settings
            </Button>
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Reports
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+{stats.newUsersToday} today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Artists</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeArtists.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">7.1% of total users</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTransactions.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+{stats.transactionsToday} today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">ZMW {stats.platformRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">5% commission earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-800">Pending Approvals</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">{stats.pendingApprovals}</div>
              <p className="text-xs text-yellow-700">Requires your attention</p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-800">Active Disputes</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">{stats.activeDisputes}</div>
              <p className="text-xs text-red-700">Needs resolution</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Recent Users */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Users</CardTitle>
                  <CardDescription>Latest user registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={user.status === "active" ? "default" : "secondary"}>
                            {user.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{user.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Subscription Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Subscription Distribution</CardTitle>
                  <CardDescription>Artist subscription tiers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subscriptionStats.map((sub) => (
                      <div key={sub.tier} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{sub.tier}</span>
                          <span>{sub.count.toLocaleString()} ({sub.percentage}%)</span>
                        </div>
                        <Progress value={sub.percentage} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Items requiring admin review</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{item.type}</Badge>
                          <p className="font-medium">{item.title}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">By {item.artist} • Submitted {item.submitted}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Review</Button>
                        <Button size="sm">Approve</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage platform users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <Card key={user.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12">
                              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-medium">{user.name}</h3>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                              <div className="flex gap-2 mt-1">
                                <Badge variant="outline">{user.role}</Badge>
                                <Badge variant={user.status === "active" ? "default" : "secondary"}>
                                  {user.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">View Profile</Button>
                            <Button size="sm" variant="outline">Edit</Button>
                            {user.status === "pending" && (
                              <Button size="sm">Approve</Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Management Tab */}
          <TabsContent value="content" className="space-y-6">
            {/* Classes */}
            <Card>
              <CardHeader>
                <CardTitle>Art Classes</CardTitle>
                <CardDescription>Add and manage art classes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Input placeholder="Title *" value={newClass.title} onChange={e => setNewClass({...newClass, title: e.target.value})} />
                  <Input placeholder="Instructor ID *" value={newClass.instructorId} onChange={e => setNewClass({...newClass, instructorId: e.target.value})} />
                  <Input type="number" placeholder="Price (ZMW) *" value={newClass.price} onChange={e => setNewClass({...newClass, price: e.target.value})} />
                  <Input placeholder="Category" value={newClass.category} onChange={e => setNewClass({...newClass, category: e.target.value})} />
                  <Input type="number" placeholder="Capacity" value={newClass.capacity} onChange={e => setNewClass({...newClass, capacity: e.target.value})} />
                  <Input placeholder="Description" value={newClass.description} onChange={e => setNewClass({...newClass, description: e.target.value})} />
                </div>
                <Button onClick={async () => {
                  if (!newClass.title || !newClass.instructorId || !newClass.price) { toast.error('Title, instructor ID and price are required'); return; }
                  try {
                    const res = await classApi.create({ ...newClass, price: parseFloat(newClass.price), capacity: parseInt(newClass.capacity) || 20 });
                    const created = res.data ?? res;
                    setClasses(prev => [...prev, created]);
                    setNewClass({ title: '', instructorId: '', price: '', capacity: '20', category: '', description: '' });
                    toast.success('Class created');
                  } catch (e: any) { toast.error(e.message || 'Failed to create class'); }
                }}>
                  <Plus className="h-4 w-4 mr-2" />Add Class
                </Button>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {classes.map((c: any) => (
                    <div key={c.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{c.title}</p>
                        <p className="text-xs text-muted-foreground">ZMW {c.price} • {c.category} • {c.enrolled ?? 0}/{c.capacity ?? 20} enrolled</p>
                      </div>
                      <Button variant="destructive" size="sm" onClick={async () => {
                        try { await classApi.delete(c.id); setClasses(prev => prev.filter(x => x.id !== c.id)); toast.success('Class deleted'); }
                        catch (e: any) { toast.error(e.message || 'Failed to delete'); }
                      }}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  {classes.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No classes yet</p>}
                </div>
              </CardContent>
            </Card>

            {/* Equipment */}
            <Card>
              <CardHeader>
                <CardTitle>Equipment & Supplies</CardTitle>
                <CardDescription>Add and manage art supplies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Input placeholder="Name *" value={newEquipment.name} onChange={e => setNewEquipment({...newEquipment, name: e.target.value})} />
                  <Input placeholder="Brand" value={newEquipment.brand} onChange={e => setNewEquipment({...newEquipment, brand: e.target.value})} />
                  <Input type="number" placeholder="Price (ZMW) *" value={newEquipment.price} onChange={e => setNewEquipment({...newEquipment, price: e.target.value})} />
                  <Input placeholder="Category" value={newEquipment.category} onChange={e => setNewEquipment({...newEquipment, category: e.target.value})} />
                  <Input type="number" placeholder="Quantity" value={newEquipment.quantity} onChange={e => setNewEquipment({...newEquipment, quantity: e.target.value})} />
                  <Input placeholder="Description" value={newEquipment.description} onChange={e => setNewEquipment({...newEquipment, description: e.target.value})} />
                </div>
                <Button onClick={async () => {
                  if (!newEquipment.name || !newEquipment.price) { toast.error('Name and price are required'); return; }
                  try {
                    const res = await equipmentApi.add({ ...newEquipment, price: parseFloat(newEquipment.price), quantity: parseInt(newEquipment.quantity) || 1, inStock: true });
                    const created = res.data ?? res;
                    setEquipment(prev => [...prev, created]);
                    setNewEquipment({ name: '', brand: '', price: '', category: '', description: '', quantity: '1' });
                    toast.success('Equipment added');
                  } catch (e: any) { toast.error(e.message || 'Failed to add equipment'); }
                }}>
                  <Plus className="h-4 w-4 mr-2" />Add Equipment
                </Button>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {equipment.map((eq: any) => (
                    <div key={eq.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{eq.name}</p>
                        <p className="text-xs text-muted-foreground">{eq.brand} • ZMW {eq.price} • {eq.category} • Qty: {eq.quantity}</p>
                      </div>
                      <Button variant="destructive" size="sm" onClick={async () => {
                        try { await equipmentApi.delete(eq.id); setEquipment(prev => prev.filter(x => x.id !== eq.id)); toast.success('Equipment deleted'); }
                        catch (e: any) { toast.error(e.message || 'Failed to delete'); }
                      }}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  {equipment.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No equipment yet</p>}
                </div>
              </CardContent>
            </Card>

            {/* Exhibitions */}
            <Card>
              <CardHeader>
                <CardTitle>Exhibitions</CardTitle>
                <CardDescription>Add and manage exhibitions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Input placeholder="Title *" value={newExhibition.title} onChange={e => setNewExhibition({...newExhibition, title: e.target.value})} />
                  <Input placeholder="Location" value={newExhibition.location} onChange={e => setNewExhibition({...newExhibition, location: e.target.value})} />
                  <Input placeholder="Curator" value={newExhibition.curator} onChange={e => setNewExhibition({...newExhibition, curator: e.target.value})} />
                  <Input type="date" title="Start Date" placeholder="Start Date" value={newExhibition.startDate} onChange={e => setNewExhibition({...newExhibition, startDate: e.target.value})} />
                  <Input type="date" title="End Date" placeholder="End Date" value={newExhibition.endDate} onChange={e => setNewExhibition({...newExhibition, endDate: e.target.value})} />
                  <select title="Exhibition Status" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newExhibition.status} onChange={e => setNewExhibition({...newExhibition, status: e.target.value})}>
                    <option value="UPCOMING">Upcoming</option>
                    <option value="ONGOING">Ongoing</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>
                <Button onClick={async () => {
                  if (!newExhibition.title) { toast.error('Title is required'); return; }
                  try {
                    const res = await exhibitionApi.create(newExhibition);
                    const created = res.data ?? res;
                    setExhibitions(prev => [...prev, created]);
                    setNewExhibition({ title: '', location: '', curator: '', startDate: '', endDate: '', status: 'UPCOMING' });
                    toast.success('Exhibition created');
                  } catch (e: any) { toast.error(e.message || 'Failed to create exhibition'); }
                }}>
                  <Plus className="h-4 w-4 mr-2" />Add Exhibition
                </Button>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {exhibitions.map((ex: any) => (
                    <div key={ex.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{ex.title}</p>
                        <p className="text-xs text-muted-foreground">{ex.location} • {ex.status} • {ex.startDate ?? ''} → {ex.endDate ?? ''}</p>
                      </div>
                      <Button variant="destructive" size="sm" onClick={async () => {
                        try { await exhibitionApi.delete(ex.id); setExhibitions(prev => prev.filter(x => x.id !== ex.id)); toast.success('Exhibition deleted'); }
                        catch (e: any) { toast.error(e.message || 'Failed to delete'); }
                      }}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  {exhibitions.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No exhibitions yet</p>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approvals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Approval Queue</CardTitle>
                <CardDescription>Review and approve submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge>{item.type}</Badge>
                              <h3 className="font-medium">{item.title}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">Submitted by {item.artist}</p>
                            <p className="text-sm text-muted-foreground">Date: {item.submitted}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Flag className="h-4 w-4 mr-1" />
                              Flag
                            </Button>
                            <Button size="sm" variant="destructive">Reject</Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="disputes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Dispute Resolution</CardTitle>
                <CardDescription>Handle customer disputes and issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {disputes.map((dispute) => (
                    <Card key={dispute.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={
                                dispute.status === "resolved" ? "default" :
                                  dispute.status === "investigating" ? "secondary" : "outline"
                              }>
                                {dispute.status}
                              </Badge>
                              <h3 className="font-medium">{dispute.type}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Buyer: {dispute.buyer} • Artist: {dispute.artist}
                            </p>
                            <p className="text-sm font-medium">Amount: ZMW {dispute.amount}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              Message
                            </Button>
                            <Button size="sm">View Details</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trends</CardTitle>
                  <CardDescription>Platform revenue over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12" />
                    <span className="ml-2">Revenue chart would go here</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>New user registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <TrendingUp className="h-12 w-12" />
                    <span className="ml-2">Growth chart would go here</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>Configure platform-wide settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-medium">Commission Rate</h3>
                    <p className="text-sm text-muted-foreground">Platform commission percentage</p>
                    <div className="flex items-center gap-2">
                      <input type="number" defaultValue="5" className="w-20 p-2 border rounded" />
                      <span>%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Minimum Withdrawal</h3>
                    <p className="text-sm text-muted-foreground">Minimum amount for artist withdrawals</p>
                    <div className="flex items-center gap-2">
                      <span>ZMW</span>
                      <input type="number" defaultValue="500" className="w-24 p-2 border rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Subscription Plans</h3>
                    <p className="text-sm text-muted-foreground">Manage subscription tiers and pricing</p>
                    <Button variant="outline">Manage Plans</Button>
                  </div>
                  <Button>Save Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <ArtworkUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      <Footer />
    </div>
  );
};

export default AdminDashboard;
