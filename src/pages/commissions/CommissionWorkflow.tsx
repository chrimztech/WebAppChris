import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  Calendar,
  FileText,
  Image,
  Send,
  Paperclip,
  Eye,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Download,
  Star,
  User,
  Palette,
  Ruler,
  Frame,
  Truck,
  CreditCard,
  Wallet,
  ArrowRight,
  ArrowLeft,
  Plus,
  Filter,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Copy,
  Share2,
  Bell,
  Settings
} from "lucide-react";

const commissions = [
  {
    id: "COM-001",
    title: "Family Portrait",
    client: {
      name: "David Lungu",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      rating: 4.8
    },
    artist: {
      name: "Chanda Mwape",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chanda",
      rating: 4.9
    },
    status: "in_progress",
    progress: 65,
    budget: 3500,
    deposit: 1750,
    deadline: "2024-03-25",
    createdAt: "2024-03-01",
    category: "Portrait",
    medium: "Oil on Canvas",
    size: "24x36 inches",
    description: "A family portrait featuring 4 members in a natural outdoor setting with warm lighting.",
    milestones: [
      { id: 1, title: "Initial Sketch", status: "completed", date: "2024-03-05", amount: 875 },
      { id: 2, title: "Color Study", status: "completed", date: "2024-03-10", amount: 875 },
      { id: 3, title: "Final Painting", status: "in_progress", date: "2024-03-20", amount: 1750 }
    ],
    messages: 12,
    revisions: 2
  },
  {
    id: "COM-002",
    title: "Corporate Mural",
    client: {
      name: "Lisa Banda",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
      rating: 4.5
    },
    artist: {
      name: "Grace Tembo",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace",
      rating: 4.7
    },
    status: "review",
    progress: 90,
    budget: 8000,
    deposit: 4000,
    deadline: "2024-03-20",
    createdAt: "2024-02-15",
    category: "Mural",
    medium: "Acrylic",
    size: "10x15 feet",
    description: "Modern abstract mural for corporate office lobby representing innovation and growth.",
    milestones: [
      { id: 1, title: "Concept Design", status: "completed", date: "2024-02-20", amount: 2000 },
      { id: 2, title: "Color Palette", status: "completed", date: "2024-02-25", amount: 2000 },
      { id: 3, title: "Installation", status: "completed", date: "2024-03-15", amount: 4000 }
    ],
    messages: 24,
    revisions: 3
  },
  {
    id: "COM-003",
    title: "Pet Portrait",
    client: {
      name: "James Phiri",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      rating: 4.9
    },
    artist: {
      name: "Sarah Banda",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      rating: 4.6
    },
    status: "requested",
    progress: 0,
    budget: 1200,
    deposit: 0,
    deadline: "2024-04-05",
    createdAt: "2024-03-12",
    category: "Pet Portrait",
    medium: "Watercolor",
    size: "12x16 inches",
    description: "Realistic portrait of a golden retriever in a garden setting.",
    milestones: [
      { id: 1, title: "Initial Sketch", status: "pending", date: "2024-03-18", amount: 600 },
      { id: 2, title: "Final Painting", status: "pending", date: "2024-04-01", amount: 600 }
    ],
    messages: 3,
    revisions: 0
  },
  {
    id: "COM-004",
    title: "Wedding Gift Painting",
    client: {
      name: "Michael Zimba",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      rating: 4.7
    },
    artist: {
      name: "James Phiri",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      rating: 4.8
    },
    status: "completed",
    progress: 100,
    budget: 2500,
    deposit: 2500,
    deadline: "2024-03-10",
    createdAt: "2024-02-01",
    category: "Landscape",
    medium: "Oil on Canvas",
    size: "20x30 inches",
    description: "Romantic landscape painting of Victoria Falls at sunset as a wedding gift.",
    milestones: [
      { id: 1, title: "Initial Sketch", status: "completed", date: "2024-02-05", amount: 625 },
      { id: 2, title: "Underpainting", status: "completed", date: "2024-02-15", amount: 625 },
      { id: 3, title: "Final Painting", status: "completed", date: "2024-03-05", amount: 1250 }
    ],
    messages: 18,
    revisions: 1
  }
];

const commissionRequests = [
  {
    id: "REQ-001",
    client: "Emily Tembo",
    title: "Abstract Office Art",
    budget: 2000,
    deadline: "2024-04-15",
    category: "Abstract",
    status: "pending"
  },
  {
    id: "REQ-002",
    client: "Robert Mwale",
    title: "Custom Book Cover",
    budget: 800,
    deadline: "2024-03-30",
    category: "Digital Art",
    status: "pending"
  },
  {
    id: "REQ-003",
    client: "Grace Phiri",
    title: "Memorial Portrait",
    budget: 1500,
    deadline: "2024-04-20",
    category: "Portrait",
    status: "pending"
  }
];

export default function CommissionWorkflow() {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedCommission, setSelectedCommission] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "review": return "bg-orange-100 text-orange-800";
      case "requested": return "bg-gray-100 text-gray-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "in_progress": return <Clock className="h-5 w-5 text-blue-500" />;
      case "pending": return <AlertCircle className="h-5 w-5 text-gray-400" />;
      default: return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const activeCommissions = commissions.filter(c => c.status !== "completed");
  const completedCommissions = commissions.filter(c => c.status === "completed");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Commission Management</h1>
              <p className="text-gray-600 mt-1">Manage custom art commissions and client requests</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                New Commission
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Commissions</p>
                  <p className="text-2xl font-bold">{activeCommissions.length}</p>
                </div>
                <MessageSquare className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Requests</p>
                  <p className="text-2xl font-bold">{commissionRequests.length}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Earnings</p>
                  <p className="text-2xl font-bold">ZMW 15,200</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold">{completedCommissions.length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger value="active" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <MessageSquare className="h-4 w-4 mr-2" />
              Active ({activeCommissions.length})
            </TabsTrigger>
            <TabsTrigger value="requests" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Bell className="h-4 w-4 mr-2" />
              Requests ({commissionRequests.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Completed ({completedCommissions.length})
            </TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <FileText className="h-4 w-4 mr-2" />
              Templates
            </TabsTrigger>
          </TabsList>

          {/* Active Commissions Tab */}
          <TabsContent value="active" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Commission List */}
              <div className="lg:col-span-2 space-y-4">
                {activeCommissions.map((commission) => (
                  <Card 
                    key={commission.id} 
                    className={`hover:shadow-lg transition-shadow cursor-pointer ${selectedCommission === commission.id ? 'ring-2 ring-purple-500' : ''}`}
                    onClick={() => setSelectedCommission(commission.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={commission.artist.avatar} />
                            <AvatarFallback>{commission.artist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-gray-900">{commission.title}</h3>
                            <p className="text-sm text-gray-500">by {commission.artist.name}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(commission.status)}>
                          {commission.status.replace("_", " ")}
                        </Badge>
                      </div>

                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{commission.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span>ZMW {commission.budget.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>{commission.deadline}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Palette className="h-4 w-4" />
                          <span>{commission.medium}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Ruler className="h-4 w-4" />
                          <span>{commission.size}</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{commission.progress}%</span>
                        </div>
                        <Progress value={commission.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            {commission.messages} messages
                          </span>
                          <span className="flex items-center gap-1">
                            <RefreshCw className="h-4 w-4" />
                            {commission.revisions} revisions
                          </span>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Commission Details Sidebar */}
              <div className="space-y-6">
                {selectedCommission ? (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle>Commission Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {(() => {
                          const commission = commissions.find(c => c.id === selectedCommission);
                          if (!commission) return null;
                          return (
                            <>
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarImage src={commission.client.avatar} />
                                  <AvatarFallback>{commission.client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{commission.client.name}</p>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                    <span className="text-sm text-gray-600">{commission.client.rating}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Budget</span>
                                  <span className="font-medium">ZMW {commission.budget.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Deposit Paid</span>
                                  <span className="font-medium text-green-600">ZMW {commission.deposit.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Remaining</span>
                                  <span className="font-medium">ZMW {(commission.budget - commission.deposit).toLocaleString()}</span>
                                </div>
                              </div>

                              <div className="pt-4 border-t">
                                <p className="text-sm font-medium mb-2">Milestones</p>
                                <div className="space-y-3">
                                  {commission.milestones.map((milestone) => (
                                    <div key={milestone.id} className="flex items-center gap-3">
                                      {getMilestoneIcon(milestone.status)}
                                      <div className="flex-1">
                                        <p className="text-sm font-medium">{milestone.title}</p>
                                        <p className="text-xs text-gray-500">{milestone.date}</p>
                                      </div>
                                      <span className="text-sm font-medium">ZMW {milestone.amount.toLocaleString()}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex gap-2 pt-4">
                                <Button className="flex-1" size="sm">
                                  <MessageSquare className="h-4 w-4 mr-1" />
                                  Message
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                            </>
                          );
                        })()}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <Image className="h-4 w-4 mr-2" />
                          Upload Progress
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Request Approval
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Request Payment
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <Truck className="h-4 w-4 mr-2" />
                          Update Shipping
                        </Button>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-6 text-center text-gray-500">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Select a commission to view details</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Commission Requests</CardTitle>
                <CardDescription>New commission requests from clients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {commissionRequests.map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <User className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{request.title}</p>
                          <p className="text-sm text-gray-500">by {request.client}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              ZMW {request.budget.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {request.deadline}
                            </span>
                            <Badge variant="outline">{request.category}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <ThumbsDown className="h-4 w-4 mr-1" />
                          Decline
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          Accept
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Completed Tab */}
          <TabsContent value="completed" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Completed Commissions</CardTitle>
                <CardDescription>Successfully delivered commission projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {completedCommissions.map((commission) => (
                    <div key={commission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={commission.artist.avatar} />
                          <AvatarFallback>{commission.artist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">{commission.title}</p>
                          <p className="text-sm text-gray-500">by {commission.artist.name}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              ZMW {commission.budget.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              Completed {commission.deadline}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Star className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Commission Templates</CardTitle>
                    <CardDescription>Reusable commission brief templates</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: "Portrait Commission", category: "Portrait", uses: 24 },
                    { name: "Landscape Painting", category: "Landscape", uses: 18 },
                    { name: "Abstract Art", category: "Abstract", uses: 12 },
                    { name: "Pet Portrait", category: "Pet Portrait", uses: 31 },
                    { name: "Corporate Art", category: "Corporate", uses: 8 },
                    { name: "Wedding Gift", category: "Gift", uses: 15 }
                  ].map((template, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <FileText className="h-8 w-8 text-purple-500" />
                          <Badge variant="outline">{template.category}</Badge>
                        </div>
                        <h3 className="font-medium text-gray-900">{template.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">Used {template.uses} times</p>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Copy className="h-4 w-4 mr-1" />
                            Use
                          </Button>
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
