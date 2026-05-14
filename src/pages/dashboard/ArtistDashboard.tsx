import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Eye, 
  Heart, 
  Star,
  Calendar,
  MessageSquare,
  Package,
  Users,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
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
  Cell
} from "recharts";

// Mock data for charts
const revenueData = [
  { month: "Jan", revenue: 4500, orders: 12 },
  { month: "Feb", revenue: 5200, orders: 15 },
  { month: "Mar", revenue: 4800, orders: 13 },
  { month: "Apr", revenue: 6100, orders: 18 },
  { month: "May", revenue: 7200, orders: 22 },
  { month: "Jun", revenue: 6800, orders: 20 },
];

const artworkPerformance = [
  { name: "Sunset Dreams", views: 1250, favorites: 89, sales: 3 },
  { name: "Urban Rhythm", views: 980, favorites: 67, sales: 2 },
  { name: "Nature's Call", views: 1450, favorites: 112, sales: 4 },
  { name: "Abstract Flow", views: 720, favorites: 45, sales: 1 },
];

const categoryData = [
  { name: "Paintings", value: 45, color: "#8b5cf6" },
  { name: "Digital Art", value: 25, color: "#06b6d4" },
  { name: "Sculptures", value: 15, color: "#f59e0b" },
  { name: "Photography", value: 15, color: "#10b981" },
];

const recentOrders = [
  { id: "ORD-001", artwork: "Sunset Dreams", buyer: "John M.", amount: 2500, status: "completed", date: "2024-03-15" },
  { id: "ORD-002", artwork: "Urban Rhythm", buyer: "Sarah K.", amount: 1800, status: "processing", date: "2024-03-14" },
  { id: "ORD-003", artwork: "Nature's Call", buyer: "Michael C.", amount: 3200, status: "shipped", date: "2024-03-13" },
  { id: "ORD-004", artwork: "Abstract Flow", buyer: "Emily R.", amount: 1500, status: "pending", date: "2024-03-12" },
];

const commissions = [
  { id: "COM-001", client: "David L.", title: "Family Portrait", status: "in_progress", progress: 65, deadline: "2024-03-25" },
  { id: "COM-002", client: "Lisa W.", title: "Corporate Mural", status: "review", progress: 90, deadline: "2024-03-20" },
  { id: "COM-003", client: "James B.", title: "Pet Portrait", status: "requested", progress: 0, deadline: "2024-04-05" },
];

export default function ArtistDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { title: "Total Revenue", value: "ZMW 32,400", change: "+12.5%", trend: "up", icon: DollarSign },
    { title: "Total Orders", value: "89", change: "+8.2%", trend: "up", icon: ShoppingBag },
    { title: "Profile Views", value: "12,450", change: "+23.1%", trend: "up", icon: Eye },
    { title: "Favorites", value: "892", change: "+15.7%", trend: "up", icon: Heart },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "processing": return "bg-blue-100 text-blue-800";
      case "shipped": return "bg-purple-100 text-purple-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "review": return "bg-orange-100 text-orange-800";
      case "requested": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Artist Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, Chanda! Here's your performance overview.</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Last 30 Days
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Package className="h-4 w-4 mr-2" />
                Add New Artwork
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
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
                      <span className="text-sm text-gray-500 ml-1">vs last month</span>
                    </div>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-full">
                    <stat.icon className="h-6 w-6 text-purple-600" />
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
            <TabsTrigger value="artworks" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Package className="h-4 w-4 mr-2" />
              My Artworks
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="commissions" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <MessageSquare className="h-4 w-4 mr-2" />
              Commissions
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
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Your monthly revenue and order trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Sales by Category</CardTitle>
                  <CardDescription>Distribution of your artwork sales</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    {categoryData.map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                          <span className="text-sm text-gray-600">{category.name}</span>
                        </div>
                        <span className="text-sm font-medium">{category.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest orders from your artworks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.slice(0, 4).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{order.artwork}</p>
                            <p className="text-sm text-gray-500">{order.buyer} • {order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">ZMW {order.amount.toLocaleString()}</p>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Orders
                  </Button>
                </CardContent>
              </Card>

              {/* Active Commissions */}
              <Card>
                <CardHeader>
                  <CardTitle>Active Commissions</CardTitle>
                  <CardDescription>Your ongoing custom art projects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {commissions.map((commission) => (
                      <div key={commission.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium text-gray-900">{commission.title}</p>
                            <p className="text-sm text-gray-500">{commission.client}</p>
                          </div>
                          <Badge className={getStatusColor(commission.status)}>
                            {commission.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{commission.progress}%</span>
                          </div>
                          <Progress value={commission.progress} className="h-2" />
                        </div>
                        <div className="flex items-center justify-between mt-2 text-sm">
                          <span className="text-gray-500 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Due: {commission.deadline}
                          </span>
                          <Button variant="ghost" size="sm" className="text-purple-600">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Commissions
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Subscription Status */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Status</CardTitle>
                <CardDescription>Your current plan and usage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">Current Plan</p>
                        <p className="text-2xl font-bold">Professional</p>
                        <p className="text-purple-200 text-sm mt-1">ZMW 500/month</p>
                      </div>
                      <Star className="h-10 w-10 text-purple-200" />
                    </div>
                    <div className="mt-4 pt-4 border-t border-purple-400">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-purple-100">Next billing</span>
                        <span className="font-medium">April 15, 2024</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Artwork Listings</p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">45</p>
                        <p className="text-sm text-gray-500">of 200 allowed</p>
                      </div>
                      <span className="text-sm text-green-600 font-medium">22.5% used</span>
                    </div>
                    <Progress value={22.5} className="mt-2 h-2" />
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Commission Rate</p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">3%</p>
                        <p className="text-sm text-gray-500">platform fee</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Lower than standard 5% rate</p>
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <Button variant="outline" className="flex-1">
                    Manage Subscription
                  </Button>
                  <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                    Upgrade Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Artworks Tab */}
          <TabsContent value="artworks" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Artworks</CardTitle>
                    <CardDescription>Manage your artwork listings</CardDescription>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Package className="h-4 w-4 mr-2" />
                    Add New Artwork
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artworkPerformance.map((artwork, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <div className="aspect-square bg-gradient-to-br from-purple-100 to-purple-200 rounded-t-lg flex items-center justify-center">
                        <Package className="h-12 w-12 text-purple-400" />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900">{artwork.name}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {artwork.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {artwork.favorites}
                          </span>
                          <span className="flex items-center gap-1">
                            <ShoppingBag className="h-3 w-3" />
                            {artwork.sales}
                          </span>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                          <Button variant="outline" size="sm" className="flex-1">View</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Management</CardTitle>
                <CardDescription>Track and manage all your orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Order ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Artwork</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Buyer</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{order.id}</td>
                          <td className="py-3 px-4">{order.artwork}</td>
                          <td className="py-3 px-4">{order.buyer}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {order.amount.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{order.date}</td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm">View</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Commissions Tab */}
          <TabsContent value="commissions" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Commission Requests</CardTitle>
                    <CardDescription>Manage custom art commissions</CardDescription>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    View All Requests
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {commissions.map((commission) => (
                    <Card key={commission.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900">{commission.title}</h3>
                              <Badge className={getStatusColor(commission.status)}>
                                {commission.status.replace("_", " ")}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">Client: {commission.client}</p>
                            <div className="flex items-center gap-6 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                Due: {commission.deadline}
                              </span>
                              <span className="flex items-center gap-1">
                                <Activity className="h-4 w-4" />
                                Progress: {commission.progress}%
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Message</Button>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">View Details</Button>
                          </div>
                        </div>
                        <div className="mt-4">
                          <Progress value={commission.progress} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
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
                  <CardTitle>Views & Engagement</CardTitle>
                  <CardDescription>Track how users interact with your artworks</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Artworks</CardTitle>
                  <CardDescription>Your best-selling pieces</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {artworkPerformance.map((artwork, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{artwork.name}</p>
                            <p className="text-sm text-gray-500">{artwork.sales} sales</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">{artwork.views} views</p>
                          <p className="text-sm text-gray-500">{artwork.favorites} favorites</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
