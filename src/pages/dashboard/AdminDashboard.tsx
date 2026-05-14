import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  DollarSign, 
  ShoppingBag, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Star,
  MessageSquare,
  Package,
  BarChart3,
  PieChart,
  Activity,
  Settings,
  Shield,
  UserCheck,
  UserX,
  Flag,
  Ban,
  RefreshCw,
  Download,
  Filter,
  Search,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  CreditCard,
  Wallet,
  Receipt,
  FileText,
  Bell,
  Mail,
  Phone,
  MapPin,
  Globe,
  Zap,
  Target,
  Award,
  TrendingDown
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

// Mock data
const platformStats = [
  { title: "Total Users", value: "12,450", change: "+15.3%", trend: "up", icon: Users, color: "bg-blue-500" },
  { title: "Total Revenue", value: "ZMW 2.4M", change: "+22.7%", trend: "up", icon: DollarSign, color: "bg-green-500" },
  { title: "Active Artists", value: "1,234", change: "+8.9%", trend: "up", icon: Star, color: "bg-purple-500" },
  { title: "Total Orders", value: "8,567", change: "+18.2%", trend: "up", icon: ShoppingBag, color: "bg-orange-500" },
  { title: "Platform Fees", value: "ZMW 120K", change: "+25.1%", trend: "up", icon: Wallet, color: "bg-cyan-500" },
  { title: "Active Subscriptions", value: "892", change: "+12.4%", trend: "up", icon: CreditCard, color: "bg-pink-500" },
];

const revenueData = [
  { month: "Jan", revenue: 180000, fees: 9000, orders: 450 },
  { month: "Feb", revenue: 220000, fees: 11000, orders: 520 },
  { month: "Mar", revenue: 195000, fees: 9750, orders: 480 },
  { month: "Apr", revenue: 280000, fees: 14000, orders: 620 },
  { month: "May", revenue: 320000, fees: 16000, orders: 710 },
  { month: "Jun", revenue: 295000, fees: 14750, orders: 680 },
];

const userGrowthData = [
  { month: "Jan", artists: 120, buyers: 450, total: 570 },
  { month: "Feb", artists: 145, buyers: 520, total: 665 },
  { month: "Mar", artists: 168, buyers: 610, total: 778 },
  { month: "Apr", artists: 195, buyers: 720, total: 915 },
  { month: "May", artists: 225, buyers: 850, total: 1075 },
  { month: "Jun", artists: 258, buyers: 980, total: 1238 },
];

const categoryRevenue = [
  { name: "Paintings", value: 45, color: "#8b5cf6" },
  { name: "Digital Art", value: 25, color: "#06b6d4" },
  { name: "Sculptures", value: 15, color: "#f59e0b" },
  { name: "Photography", value: 10, color: "#10b981" },
  { name: "Equipment", value: 5, color: "#ef4444" },
];

const recentUsers = [
  { id: 1, name: "Chanda Mwape", email: "chanda@example.com", role: "Artist", status: "active", joined: "2024-03-15", artworks: 23 },
  { id: 2, name: "Sarah Banda", email: "sarah@example.com", role: "Buyer", status: "active", joined: "2024-03-14", orders: 8 },
  { id: 3, name: "James Phiri", email: "james@example.com", role: "Artist", status: "pending", joined: "2024-03-13", artworks: 0 },
  { id: 4, name: "Grace Tembo", email: "grace@example.com", role: "Instructor", status: "active", joined: "2024-03-12", classes: 5 },
  { id: 5, name: "Michael Zimba", email: "michael@example.com", role: "Artist", status: "suspended", joined: "2024-03-10", artworks: 12 },
];

const pendingApprovals = [
  { id: 1, type: "artwork", user: "Chanda Mwape", item: "Sunset Dreams", status: "pending", date: "2024-03-15" },
  { id: 2, type: "artist", user: "James Phiri", item: "Artist Verification", status: "pending", date: "2024-03-13" },
  { id: 3, type: "withdrawal", user: "Sarah Banda", item: "ZMW 5,000", status: "pending", date: "2024-03-14" },
  { id: 4, type: "commission", user: "David Lungu", item: "Custom Portrait", status: "review", date: "2024-03-12" },
];

const recentTransactions = [
  { id: "TXN-001", type: "Purchase", user: "Sarah Banda", amount: 2500, fee: 125, status: "completed", date: "2024-03-15" },
  { id: "TXN-002", type: "Subscription", user: "Chanda Mwape", amount: 500, fee: 0, status: "completed", date: "2024-03-14" },
  { id: "TXN-003", type: "Withdrawal", user: "Grace Tembo", amount: 3000, fee: 50, status: "processing", date: "2024-03-13" },
  { id: "TXN-004", type: "Commission", user: "Michael Zimba", amount: 1500, fee: 75, status: "completed", date: "2024-03-12" },
];

const systemAlerts = [
  { id: 1, type: "warning", message: "High server load detected", time: "5 minutes ago" },
  { id: 2, type: "info", message: "New artist verification pending", time: "15 minutes ago" },
  { id: 3, type: "success", message: "Payment gateway backup completed", time: "1 hour ago" },
  { id: 4, type: "error", message: "Failed email delivery to 3 users", time: "2 hours ago" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "suspended": return "bg-red-100 text-red-800";
      case "completed": return "bg-green-100 text-green-800";
      case "processing": return "bg-blue-100 text-blue-800";
      case "review": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning": return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "error": return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "success": return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return <Bell className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Platform overview and management center</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Report
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Settings className="h-4 w-4 mr-2" />
                Platform Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {platformStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.trend === "up" ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                      )}
                      <span className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 ${stat.color} rounded-full`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Users className="h-4 w-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <DollarSign className="h-4 w-4 mr-2" />
              Transactions
            </TabsTrigger>
            <TabsTrigger value="content" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Package className="h-4 w-4 mr-2" />
              Content
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Activity className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Platform Revenue</CardTitle>
                  <CardDescription>Monthly revenue and platform fees</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`ZMW ${value.toLocaleString()}`, ""]} />
                      <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} name="Revenue" />
                      <Area type="monotone" dataKey="fees" stroke="#10b981" fill="#10b981" fillOpacity={0.2} name="Platform Fees" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Category</CardTitle>
                  <CardDescription>Distribution across art categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={categoryRevenue}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryRevenue.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* System Alerts & Pending Approvals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle>System Alerts</CardTitle>
                  <CardDescription>Recent system notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {systemAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pending Approvals */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>Items requiring admin review</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingApprovals.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            {item.type === "artwork" && <Package className="h-5 w-5 text-purple-600" />}
                            {item.type === "artist" && <UserCheck className="h-5 w-5 text-purple-600" />}
                            {item.type === "withdrawal" && <Wallet className="h-5 w-5 text-purple-600" />}
                            {item.type === "commission" && <MessageSquare className="h-5 w-5 text-purple-600" />}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{item.item}</p>
                            <p className="text-sm text-gray-500">{item.user} • {item.date}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Reject</Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">Approve</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest platform transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Transaction ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Platform Fee</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((txn) => (
                        <tr key={txn.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{txn.id}</td>
                          <td className="py-3 px-4">{txn.type}</td>
                          <td className="py-3 px-4">{txn.user}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {txn.amount.toLocaleString()}</td>
                          <td className="py-3 px-4 text-green-600">ZMW {txn.fee.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(txn.status)}>
                              {txn.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{txn.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage platform users and permissions</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      <Users className="h-4 w-4 mr-2" />
                      Add User
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Email</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Role</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Joined</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Activity</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentUsers.map((user) => (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <span className="font-medium">{user.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{user.email}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{user.role}</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(user.status)}>
                              {user.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{user.joined}</td>
                          <td className="py-3 px-4 text-gray-600">
                            {user.artworks !== undefined && `${user.artworks} artworks`}
                            {user.orders !== undefined && `${user.orders} orders`}
                            {user.classes !== undefined && `${user.classes} classes`}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Shield className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Ban className="h-4 w-4" />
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

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold">ZMW 2.4M</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Platform Fees</p>
                      <p className="text-2xl font-bold">ZMW 120K</p>
                    </div>
                    <Wallet className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Pending Payouts</p>
                      <p className="text-2xl font-bold">ZMW 45K</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Refunds</p>
                      <p className="text-2xl font-bold">ZMW 8.5K</p>
                    </div>
                    <RefreshCw className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>Complete transaction records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Transaction ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Platform Fee</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Net Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((txn) => (
                        <tr key={txn.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{txn.id}</td>
                          <td className="py-3 px-4">{txn.type}</td>
                          <td className="py-3 px-4">{txn.user}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {txn.amount.toLocaleString()}</td>
                          <td className="py-3 px-4 text-green-600">ZMW {txn.fee.toLocaleString()}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {(txn.amount - txn.fee).toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(txn.status)}>
                              {txn.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{txn.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Artworks</p>
                      <p className="text-2xl font-bold">5,678</p>
                    </div>
                    <Package className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Pending Review</p>
                      <p className="text-2xl font-bold">23</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Flagged Content</p>
                      <p className="text-2xl font-bold">5</p>
                    </div>
                    <Flag className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Content Moderation</CardTitle>
                <CardDescription>Review and manage platform content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.filter(item => item.type === "artwork").map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                          <Package className="h-8 w-8 text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.item}</p>
                          <p className="text-sm text-gray-500">By {item.user} • {item.date}</p>
                          <Badge className="mt-1 bg-yellow-100 text-yellow-800">Pending Review</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Flag className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>Monthly user registration trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="artists" fill="#8b5cf6" name="Artists" />
                      <Bar dataKey="buyers" fill="#06b6d4" name="Buyers" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Order Trends</CardTitle>
                  <CardDescription>Monthly order volume</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} name="Orders" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Platform Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Average Order Value</p>
                    <p className="text-2xl font-bold">ZMW 2,850</p>
                    <p className="text-sm text-green-600 mt-1">+12.3% from last month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Conversion Rate</p>
                    <p className="text-2xl font-bold">3.2%</p>
                    <p className="text-sm text-green-600 mt-1">+0.5% from last month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Artist Retention</p>
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-sm text-green-600 mt-1">+2.1% from last month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Customer Satisfaction</p>
                    <p className="text-2xl font-bold">4.7/5</p>
                    <p className="text-sm text-green-600 mt-1">+0.2 from last month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
