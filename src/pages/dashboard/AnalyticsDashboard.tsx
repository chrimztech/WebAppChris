import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Eye, 
  Heart, 
  ShoppingBag,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Tablet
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
  Legend,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";

// Mock data
const revenueAnalytics = [
  { month: "Jan", revenue: 180000, orders: 450, avgOrder: 400, conversion: 2.8 },
  { month: "Feb", revenue: 220000, orders: 520, avgOrder: 423, conversion: 3.1 },
  { month: "Mar", revenue: 195000, orders: 480, avgOrder: 406, conversion: 2.9 },
  { month: "Apr", revenue: 280000, orders: 620, avgOrder: 452, conversion: 3.4 },
  { month: "May", revenue: 320000, orders: 710, avgOrder: 451, conversion: 3.6 },
  { month: "Jun", revenue: 295000, orders: 680, avgOrder: 434, conversion: 3.3 },
];

const userEngagement = [
  { day: "Mon", pageViews: 12500, sessions: 3200, bounceRate: 42 },
  { day: "Tue", pageViews: 14200, sessions: 3600, bounceRate: 38 },
  { day: "Wed", pageViews: 13800, sessions: 3450, bounceRate: 40 },
  { day: "Thu", pageViews: 15100, sessions: 3800, bounceRate: 36 },
  { day: "Fri", pageViews: 16500, sessions: 4100, bounceRate: 34 },
  { day: "Sat", pageViews: 18200, sessions: 4500, bounceRate: 32 },
  { day: "Sun", pageViews: 17800, sessions: 4400, bounceRate: 33 },
];

const categoryPerformance = [
  { category: "Paintings", revenue: 125000, orders: 320, growth: 15.2 },
  { category: "Digital Art", revenue: 85000, orders: 280, growth: 22.5 },
  { category: "Sculptures", revenue: 45000, orders: 85, growth: 8.3 },
  { category: "Photography", revenue: 35000, orders: 120, growth: 18.7 },
  { category: "Equipment", revenue: 25000, orders: 450, growth: 12.1 },
];

const artistPerformance = [
  { name: "Chanda Mwape", revenue: 45000, artworks: 23, rating: 4.9, growth: 25.3 },
  { name: "Grace Tembo", revenue: 38000, artworks: 18, rating: 4.8, growth: 18.7 },
  { name: "James Phiri", revenue: 32000, artworks: 15, rating: 4.7, growth: 22.1 },
  { name: "Sarah Banda", revenue: 28000, artworks: 12, rating: 4.6, growth: 15.8 },
  { name: "Michael Zimba", revenue: 25000, artworks: 10, rating: 4.5, growth: 12.4 },
];

const geographicData = [
  { region: "Lusaka", users: 4500, revenue: 125000, percentage: 35 },
  { region: "Copperbelt", users: 2800, revenue: 78000, percentage: 22 },
  { region: "Southern", users: 1500, revenue: 42000, percentage: 12 },
  { region: "Eastern", users: 1200, revenue: 33000, percentage: 9 },
  { region: "Central", users: 1000, revenue: 28000, percentage: 8 },
  { region: "Other", users: 1450, revenue: 40000, percentage: 14 },
];

const deviceData = [
  { name: "Mobile", value: 65, color: "#8b5cf6" },
  { name: "Desktop", value: 28, color: "#06b6d4" },
  { name: "Tablet", value: 7, color: "#f59e0b" },
];

const trafficSources = [
  { source: "Direct", visitors: 4500, percentage: 35, color: "#8b5cf6" },
  { source: "Social Media", visitors: 3200, percentage: 25, color: "#06b6d4" },
  { source: "Search Engines", visitors: 2800, percentage: 22, color: "#10b981" },
  { source: "Referrals", visitors: 1500, percentage: 12, color: "#f59e0b" },
  { source: "Email", visitors: 800, percentage: 6, color: "#ef4444" },
];

const conversionFunnel = [
  { stage: "Visitors", count: 12800, percentage: 100 },
  { stage: "Product Views", count: 8500, percentage: 66.4 },
  { stage: "Add to Cart", count: 2100, percentage: 16.4 },
  { stage: "Checkout", count: 850, percentage: 6.6 },
  { stage: "Purchase", count: 420, percentage: 3.3 },
];

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [dateRange, setDateRange] = useState("30d");

  const stats = [
    { title: "Total Revenue", value: "ZMW 2.4M", change: "+22.7%", trend: "up", icon: DollarSign, color: "bg-green-500" },
    { title: "Total Users", value: "12,450", change: "+15.3%", trend: "up", icon: Users, color: "bg-blue-500" },
    { title: "Page Views", value: "1.2M", change: "+18.9%", trend: "up", icon: Eye, color: "bg-purple-500" },
    { title: "Conversion Rate", value: "3.3%", change: "+0.5%", trend: "up", icon: Target, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600 mt-1">Comprehensive platform analytics and insights</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm p-1">
                {["7d", "30d", "90d", "1y"].map((range) => (
                  <Button
                    key={range}
                    variant={dateRange === range ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setDateRange(range)}
                    className={dateRange === range ? "bg-purple-600" : ""}
                  >
                    {range}
                  </Button>
                ))}
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh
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
                      <span className="text-sm text-gray-500 ml-1">vs last period</span>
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
            <TabsTrigger value="revenue" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <DollarSign className="h-4 w-4 mr-2" />
              Revenue
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Users className="h-4 w-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="engagement" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Activity className="h-4 w-4 mr-2" />
              Engagement
            </TabsTrigger>
            <TabsTrigger value="geographic" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Globe className="h-4 w-4 mr-2" />
              Geographic
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Trend */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueAnalytics}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`ZMW ${value.toLocaleString()}`, ""]} />
                      <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Device Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Device Distribution</CardTitle>
                  <CardDescription>User device breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={deviceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {deviceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    {deviceData.map((device, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {device.name === "Mobile" && <Smartphone className="h-4 w-4 text-gray-500" />}
                          {device.name === "Desktop" && <Monitor className="h-4 w-4 text-gray-500" />}
                          {device.name === "Tablet" && <Tablet className="h-4 w-4 text-gray-500" />}
                          <span className="text-sm text-gray-600">{device.name}</span>
                        </div>
                        <span className="text-sm font-medium">{device.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Conversion Funnel & Traffic Sources */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Conversion Funnel */}
              <Card>
                <CardHeader>
                  <CardTitle>Conversion Funnel</CardTitle>
                  <CardDescription>User journey from visitor to purchase</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {conversionFunnel.map((stage, index) => (
                      <div key={index} className="relative">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                          <span className="text-sm text-gray-500">{stage.count.toLocaleString()} ({stage.percentage}%)</span>
                        </div>
                        <Progress value={stage.percentage} className="h-3" />
                        {index < conversionFunnel.length - 1 && (
                          <div className="absolute right-0 top-1/2 transform translate-x-full -translate-y-1/2">
                            <div className="w-0 h-0 border-l-8 border-l-gray-300 border-y-4 border-y-transparent"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Traffic Sources */}
              <Card>
                <CardHeader>
                  <CardTitle>Traffic Sources</CardTitle>
                  <CardDescription>Where your visitors come from</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trafficSources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                          <span className="font-medium text-gray-900">{source.source}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">{source.visitors.toLocaleString()}</p>
                          <p className="text-sm text-gray-500">{source.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performing Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Category Performance</CardTitle>
                <CardDescription>Revenue and growth by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Orders</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Avg Order</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Growth</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryPerformance.map((category, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{category.category}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {category.revenue.toLocaleString()}</td>
                          <td className="py-3 px-4">{category.orders}</td>
                          <td className="py-3 px-4">ZMW {Math.round(category.revenue / category.orders).toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="text-green-600 font-medium">+{category.growth}%</span>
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

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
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
                    <Award className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg Order Value</p>
                      <p className="text-2xl font-bold">ZMW 2,850</p>
                    </div>
                    <Target className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Monthly Growth</p>
                      <p className="text-2xl font-bold">+22.7%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Analytics</CardTitle>
                <CardDescription>Detailed revenue breakdown and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={revenueAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === "revenue" ? `ZMW ${value.toLocaleString()}` : value,
                      name === "revenue" ? "Revenue" : "Orders"
                    ]} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#8b5cf6" name="Revenue" />
                    <Bar dataKey="orders" fill="#06b6d4" name="Orders" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>Monthly user registration trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueAnalytics}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} name="New Users" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Artists</CardTitle>
                  <CardDescription>Highest performing artists</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {artistPerformance.map((artist, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{artist.name}</p>
                            <p className="text-sm text-gray-500">{artist.artworks} artworks</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">ZMW {artist.revenue.toLocaleString()}</p>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span className="text-sm text-green-600">+{artist.growth}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Engagement Tab */}
          <TabsContent value="engagement" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Engagement</CardTitle>
                <CardDescription>Daily engagement metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={userEngagement}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="pageViews" fill="#8b5cf6" name="Page Views" />
                    <Bar yAxisId="left" dataKey="sessions" fill="#06b6d4" name="Sessions" />
                    <Line yAxisId="right" type="monotone" dataKey="bounceRate" stroke="#ef4444" name="Bounce Rate (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Geographic Tab */}
          <TabsContent value="geographic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>User and revenue distribution by region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {geographicData.map((region, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-purple-600" />
                            <h3 className="font-semibold text-gray-900">{region.region}</h3>
                          </div>
                          <Badge className="bg-purple-100 text-purple-800">{region.percentage}%</Badge>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Users</span>
                            <span className="font-medium">{region.users.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Revenue</span>
                            <span className="font-medium">ZMW {region.revenue.toLocaleString()}</span>
                          </div>
                          <Progress value={region.percentage} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
