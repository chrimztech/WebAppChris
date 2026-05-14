import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Check, 
  Star, 
  Zap, 
  Crown, 
  Building2, 
  CreditCard, 
  Calendar, 
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Download,
  Settings,
  Bell,
  Shield,
  Gift,
  TrendingUp,
  Users,
  Package,
  BarChart3,
  MessageSquare,
  Award,
  Sparkles
} from "lucide-react";

const subscriptionTiers = [
  {
    id: "free",
    name: "Free",
    price: 0,
    period: "forever",
    description: "Perfect for getting started",
    icon: Star,
    color: "bg-gray-500",
    features: [
      "Up to 5 artwork listings",
      "Basic analytics",
      "Standard support",
      "2% platform fee",
      "Community access"
    ],
    limitations: [
      "Limited storage (500MB)",
      "No priority support",
      "No featured artist badge"
    ],
    popular: false
  },
  {
    id: "basic",
    name: "Basic",
    price: 250,
    period: "month",
    description: "For emerging artists",
    icon: Zap,
    color: "bg-blue-500",
    features: [
      "Up to 50 artwork listings",
      "Basic analytics dashboard",
      "Email support",
      "5% platform fee",
      "Community access",
      "Custom portfolio URL"
    ],
    limitations: [
      "Limited storage (2GB)",
      "No priority support"
    ],
    popular: false
  },
  {
    id: "professional",
    name: "Professional",
    price: 500,
    period: "month",
    description: "Most popular for serious artists",
    icon: Crown,
    color: "bg-purple-500",
    features: [
      "Up to 200 artwork listings",
      "Advanced analytics & insights",
      "Priority email & chat support",
      "3% platform fee",
      "Featured artist badge",
      "Custom portfolio URL",
      "Promotional tools",
      "Early access to new features"
    ],
    limitations: [],
    popular: true
  },
  {
    id: "studio",
    name: "Studio",
    price: 1000,
    period: "month",
    description: "For established artists & studios",
    icon: Building2,
    color: "bg-orange-500",
    features: [
      "Unlimited artwork listings",
      "Comprehensive analytics suite",
      "Dedicated account manager",
      "2% platform fee",
      "Featured artist badge",
      "Custom portfolio URL",
      "Advanced promotional tools",
      "Priority listing in search",
      "Bulk upload tools",
      "API access"
    ],
    limitations: [],
    popular: false
  },
  {
    id: "gallery",
    name: "Gallery",
    price: 2500,
    period: "month",
    description: "For galleries & institutions",
    icon: Award,
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
    features: [
      "Unlimited artwork listings",
      "Enterprise analytics & reporting",
      "Dedicated account manager",
      "1% platform fee",
      "Homepage featured placement",
      "Custom branding options",
      "White-label solutions",
      "Priority support 24/7",
      "Bulk management tools",
      "Full API access",
      "Custom integrations",
      "Marketing campaigns"
    ],
    limitations: [],
    popular: false
  }
];

const currentSubscription = {
  tier: "professional",
  status: "active",
  startDate: "2024-01-15",
  nextBillingDate: "2024-04-15",
  amount: 500,
  paymentMethod: "Visa ending in 4242",
  autoRenew: true
};

const billingHistory = [
  { id: "INV-001", date: "2024-03-15", amount: 500, status: "paid", method: "Visa ****4242" },
  { id: "INV-002", date: "2024-02-15", amount: 500, status: "paid", method: "Visa ****4242" },
  { id: "INV-003", date: "2024-01-15", amount: 500, status: "paid", method: "Visa ****4242" },
  { id: "INV-004", date: "2023-12-15", amount: 250, status: "paid", method: "MTN Mobile Money" },
  { id: "INV-005", date: "2023-11-15", amount: 250, status: "paid", method: "MTN Mobile Money" },
];

const usageStats = {
  artworks: { used: 45, total: 200, percentage: 22.5 },
  storage: { used: 1.2, total: 10, percentage: 12 },
  apiCalls: { used: 1250, total: 10000, percentage: 12.5 }
};

export default function SubscriptionManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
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
              <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
              <p className="text-gray-600 mt-1">Manage your subscription plan and billing</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Download Invoice
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Settings className="h-4 w-4 mr-2" />
                Billing Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Current Subscription Status */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Current Plan</p>
                    <p className="text-2xl font-bold capitalize">{currentSubscription.tier}</p>
                    <p className="text-purple-200 text-sm mt-1">ZMW {currentSubscription.amount}/month</p>
                  </div>
                  <Crown className="h-10 w-10 text-purple-200" />
                </div>
                <div className="mt-4 pt-4 border-t border-purple-400">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-100">Status</span>
                    <Badge className="bg-green-500 text-white">Active</Badge>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Next Billing Date</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <p className="text-xl font-bold text-gray-900">{currentSubscription.nextBillingDate}</p>
                </div>
                <p className="text-sm text-gray-500 mt-2">Auto-renew: {currentSubscription.autoRenew ? "Enabled" : "Disabled"}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Payment Method</p>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-gray-400" />
                  <p className="text-xl font-bold text-gray-900">{currentSubscription.paymentMethod}</p>
                </div>
                <Button variant="link" className="p-0 h-auto text-purple-600 mt-2">
                  Update payment method
                </Button>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Member Since</p>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <p className="text-xl font-bold text-gray-900">{currentSubscription.startDate}</p>
                </div>
                <p className="text-sm text-gray-500 mt-2">3 months active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="plans" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Sparkles className="h-4 w-4 mr-2" />
              Plans
            </TabsTrigger>
            <TabsTrigger value="billing" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <CreditCard className="h-4 w-4 mr-2" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="usage" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <TrendingUp className="h-4 w-4 mr-2" />
              Usage
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Plan Features */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Your Plan Features</CardTitle>
                  <CardDescription>Professional tier benefits</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subscriptionTiers.find(t => t.id === "professional")?.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Manage your subscription</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <ArrowUpRight className="h-4 w-4 mr-2" />
                    Upgrade Plan
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Change Billing Cycle
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Update Payment Method
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoices
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Bell className="h-4 w-4 mr-2" />
                    Billing Notifications
                  </Button>
                  <Button className="w-full justify-start text-red-600 hover:text-red-700" variant="outline">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Cancel Subscription
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Usage Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Usage Overview</CardTitle>
                <CardDescription>Your current usage against plan limits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Artwork Listings</span>
                      <span className="text-sm text-gray-500">{usageStats.artworks.used} / {usageStats.artworks.total}</span>
                    </div>
                    <Progress value={usageStats.artworks.percentage} className="h-2" />
                    <p className="text-xs text-gray-500 mt-2">{usageStats.artworks.percentage}% used</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Storage</span>
                      <span className="text-sm text-gray-500">{usageStats.storage.used}GB / {usageStats.storage.total}GB</span>
                    </div>
                    <Progress value={usageStats.storage.percentage} className="h-2" />
                    <p className="text-xs text-gray-500 mt-2">{usageStats.storage.percentage}% used</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">API Calls</span>
                      <span className="text-sm text-gray-500">{usageStats.apiCalls.used.toLocaleString()} / {usageStats.apiCalls.total.toLocaleString()}</span>
                    </div>
                    <Progress value={usageStats.apiCalls.percentage} className="h-2" />
                    <p className="text-xs text-gray-500 mt-2">{usageStats.apiCalls.percentage}% used</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
              <p className="text-gray-600 mt-2">Select the perfect plan for your artistic journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {subscriptionTiers.map((tier) => (
                <Card 
                  key={tier.id} 
                  className={`relative hover:shadow-lg transition-shadow ${tier.popular ? 'ring-2 ring-purple-500' : ''}`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-purple-600 text-white px-3 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-2">
                    <div className={`w-12 h-12 ${tier.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <tier.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription className="text-sm">{tier.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-gray-900">ZMW {tier.price}</span>
                      {tier.price > 0 && <span className="text-gray-500">/{tier.period}</span>}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2 mb-6">
                      {tier.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {tier.id === currentSubscription.tier ? (
                      <Button className="w-full" disabled>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Current Plan
                      </Button>
                    ) : (
                      <Button 
                        className={`w-full ${tier.popular ? 'bg-purple-600 hover:bg-purple-700' : ''}`}
                        variant={tier.popular ? "default" : "outline"}
                        onClick={() => setSelectedTier(tier.id)}
                      >
                        {tier.price === 0 ? "Get Started" : "Upgrade"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Comparison Table */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Plan Comparison</CardTitle>
                <CardDescription>Detailed feature comparison across all plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Feature</th>
                        {subscriptionTiers.map((tier) => (
                          <th key={tier.id} className="text-center py-3 px-4 font-medium text-gray-600">
                            {tier.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Artwork Listings</td>
                        <td className="py-3 px-4 text-center">5</td>
                        <td className="py-3 px-4 text-center">50</td>
                        <td className="py-3 px-4 text-center">200</td>
                        <td className="py-3 px-4 text-center">Unlimited</td>
                        <td className="py-3 px-4 text-center">Unlimited</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Platform Fee</td>
                        <td className="py-3 px-4 text-center">2%</td>
                        <td className="py-3 px-4 text-center">5%</td>
                        <td className="py-3 px-4 text-center">3%</td>
                        <td className="py-3 px-4 text-center">2%</td>
                        <td className="py-3 px-4 text-center">1%</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Analytics</td>
                        <td className="py-3 px-4 text-center">Basic</td>
                        <td className="py-3 px-4 text-center">Basic</td>
                        <td className="py-3 px-4 text-center">Advanced</td>
                        <td className="py-3 px-4 text-center">Comprehensive</td>
                        <td className="py-3 px-4 text-center">Enterprise</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Support</td>
                        <td className="py-3 px-4 text-center">Community</td>
                        <td className="py-3 px-4 text-center">Email</td>
                        <td className="py-3 px-4 text-center">Priority</td>
                        <td className="py-3 px-4 text-center">Dedicated</td>
                        <td className="py-3 px-4 text-center">24/7</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Featured Badge</td>
                        <td className="py-3 px-4 text-center">-</td>
                        <td className="py-3 px-4 text-center">-</td>
                        <td className="py-3 px-4 text-center"><Check className="h-4 w-4 text-green-500 mx-auto" /></td>
                        <td className="py-3 px-4 text-center"><Check className="h-4 w-4 text-green-500 mx-auto" /></td>
                        <td className="py-3 px-4 text-center"><Check className="h-4 w-4 text-green-500 mx-auto" /></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">API Access</td>
                        <td className="py-3 px-4 text-center">-</td>
                        <td className="py-3 px-4 text-center">-</td>
                        <td className="py-3 px-4 text-center">-</td>
                        <td className="py-3 px-4 text-center"><Check className="h-4 w-4 text-green-500 mx-auto" /></td>
                        <td className="py-3 px-4 text-center"><Check className="h-4 w-4 text-green-500 mx-auto" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Billing History</CardTitle>
                    <CardDescription>Your payment history and invoices</CardDescription>
                  </div>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Invoice</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Payment Method</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {billingHistory.map((invoice) => (
                        <tr key={invoice.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{invoice.id}</td>
                          <td className="py-3 px-4 text-gray-600">{invoice.date}</td>
                          <td className="py-3 px-4 font-semibold">ZMW {invoice.amount}</td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(invoice.status)}>
                              {invoice.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{invoice.method}</td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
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

          {/* Usage Tab */}
          <TabsContent value="usage" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Artwork Listings</CardTitle>
                  <CardDescription>Your current listing usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <p className="text-4xl font-bold text-gray-900">{usageStats.artworks.used}</p>
                    <p className="text-sm text-gray-500">of {usageStats.artworks.total} allowed</p>
                  </div>
                  <Progress value={usageStats.artworks.percentage} className="h-3" />
                  <p className="text-center text-sm text-gray-600 mt-2">{usageStats.artworks.percentage}% used</p>
                  <Button className="w-full mt-4" variant="outline">
                    <Package className="h-4 w-4 mr-2" />
                    Add New Artwork
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Storage Usage</CardTitle>
                  <CardDescription>Your storage consumption</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <p className="text-4xl font-bold text-gray-900">{usageStats.storage.used}GB</p>
                    <p className="text-sm text-gray-500">of {usageStats.storage.total}GB allowed</p>
                  </div>
                  <Progress value={usageStats.storage.percentage} className="h-3" />
                  <p className="text-center text-sm text-gray-600 mt-2">{usageStats.storage.percentage}% used</p>
                  <Button className="w-full mt-4" variant="outline">
                    <Shield className="h-4 w-4 mr-2" />
                    Manage Storage
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Calls</CardTitle>
                  <CardDescription>Your API usage this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <p className="text-4xl font-bold text-gray-900">{usageStats.apiCalls.used.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">of {usageStats.apiCalls.total.toLocaleString()} allowed</p>
                  </div>
                  <Progress value={usageStats.apiCalls.percentage} className="h-3" />
                  <p className="text-center text-sm text-gray-600 mt-2">{usageStats.apiCalls.percentage}% used</p>
                  <Button className="w-full mt-4" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    API Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
