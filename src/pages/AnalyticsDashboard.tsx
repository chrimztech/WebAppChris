import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  Eye, 
  Heart, 
  ShoppingBag, 
  Users,
  Calendar,
  Download,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react";

const AnalyticsDashboard = () => {
  // Mock analytics data
  const overviewStats = {
    totalRevenue: 125000,
    revenueChange: 12.5,
    totalViews: 452300,
    viewsChange: 8.3,
    totalSales: 2340,
    salesChange: 15.2,
    conversionRate: 3.2,
    conversionChange: 0.8
  };

  const revenueByMonth = [
    { month: "Jan", revenue: 8500 },
    { month: "Feb", revenue: 9200 },
    { month: "Mar", revenue: 10800 },
    { month: "Apr", revenue: 11500 },
    { month: "May", revenue: 12300 },
    { month: "Jun", revenue: 13100 },
  ];

  const topCategories = [
    { name: "Paintings", sales: 1240, percentage: 53 },
    { name: "Digital Art", sales: 560, percentage: 24 },
    { name: "Photography", sales: 340, percentage: 15 },
    { name: "Sculptures", sales: 200, percentage: 8 },
  ];

  const topArtists = [
    { name: "John Doe", sales: 89, revenue: 45230 },
    { name: "Jane Smith", sales: 76, revenue: 38450 },
    { name: "Mike Johnson", sales: 65, revenue: 32100 },
    { name: "Sarah Williams", sales: 54, revenue: 27800 },
    { name: "David Brown", sales: 43, revenue: 21500 },
  ];

  const recentTransactions = [
    { id: 1, artwork: "Sunset Over Lusaka", buyer: "Alice Mwansa", amount: 450, date: "2024-03-15", status: "completed" },
    { id: 2, artwork: "African Heritage", buyer: "Bob Phiri", amount: 680, date: "2024-03-14", status: "completed" },
    { id: 3, artwork: "Digital Dreams", buyer: "Carol Banda", amount: 320, date: "2024-03-13", status: "pending" },
    { id: 4, artwork: "Nature's Call", buyer: "David Tembo", amount: 550, date: "2024-03-12", status: "completed" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Platform performance and insights</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="year">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">ZMW {overviewStats.totalRevenue.toLocaleString()}</div>
              <div className="flex items-center gap-1 text-xs">
                {overviewStats.revenueChange > 0 ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={overviewStats.revenueChange > 0 ? "text-green-500" : "text-red-500"}>
                  {overviewStats.revenueChange}%
                </span>
                <span className="text-muted-foreground">from last period</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overviewStats.totalViews.toLocaleString()}</div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">{overviewStats.viewsChange}%</span>
                <span className="text-muted-foreground">from last period</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overviewStats.totalSales.toLocaleString()}</div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">{overviewStats.salesChange}%</span>
                <span className="text-muted-foreground">from last period</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overviewStats.conversionRate}%</div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">{overviewStats.conversionChange}%</span>
                <span className="text-muted-foreground">from last period</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <LineChart className="h-12 w-12" />
                    <span className="ml-2">Revenue chart visualization</span>
                  </div>
                </CardContent>
              </Card>

              {/* Top Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Sales by Category</CardTitle>
                  <CardDescription>Distribution of sales across categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topCategories.map((category) => (
                      <div key={category.name} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{category.name}</span>
                          <span>{category.sales} sales ({category.percentage}%)</span>
                        </div>
                        <Progress value={category.percentage} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Artists */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Artists</CardTitle>
                <CardDescription>Artists with highest sales and revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topArtists.map((artist, index) => (
                    <div key={artist.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{artist.name}</p>
                          <p className="text-sm text-muted-foreground">{artist.sales} sales</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">ZMW {artist.revenue.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Commission</CardTitle>
                  <CardDescription>5% commission earned</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">ZMW 6,250</div>
                  <p className="text-sm text-muted-foreground">From ZMW 125,000 total sales</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Artist Payouts</CardTitle>
                  <CardDescription>Artist earnings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">ZMW 118,750</div>
                  <p className="text-sm text-muted-foreground">95% of total sales</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Average Order Value</CardTitle>
                  <CardDescription>Per transaction</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">ZMW 534</div>
                  <p className="text-sm text-muted-foreground">+12% from last period</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest sales and purchases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{transaction.artwork}</p>
                        <p className="text-sm text-muted-foreground">Buyer: {transaction.buyer}</p>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">ZMW {transaction.amount}</p>
                        <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>New user registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12" />
                    <span className="ml-2">User growth chart</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>User Demographics</CardTitle>
                  <CardDescription>User distribution by role</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <PieChart className="h-12 w-12" />
                    <span className="ml-2">Demographics chart</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default AnalyticsDashboard;
