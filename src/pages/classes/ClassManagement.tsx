import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  MapPin, 
  Star, 
  DollarSign,
  BookOpen,
  Play,
  Pause,
  CheckCircle,
  AlertCircle,
  Download,
  Upload,
  MessageSquare,
  FileText,
  Award,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Plus,
  Filter,
  Search,
  MoreVertical,
  RefreshCw,
  Settings,
  Bell,
  Share2,
  Copy,
  ExternalLink,
  Mic,
  Camera,
  Monitor,
  Globe,
  Lock,
  Unlock,
  UserPlus,
  UserMinus,
  BarChart3,
  PieChart,
  Activity
} from "lucide-react";

const classes = [
  {
    id: "CLS-001",
    title: "Oil Painting Fundamentals",
    instructor: {
      name: "Chanda Mwape",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chanda",
      rating: 4.9
    },
    type: "live",
    status: "upcoming",
    category: "Painting",
    level: "Beginner",
    price: 150,
    currency: "ZMW",
    capacity: 20,
    enrolled: 18,
    startDate: "2024-03-25",
    endDate: "2024-04-25",
    schedule: "Mon, Wed, Fri - 10:00 AM",
    duration: "2 hours",
    location: "Online (Zoom)",
    description: "Learn the fundamentals of oil painting from basic techniques to creating your first masterpiece.",
    modules: 12,
    completedModules: 0,
    rating: 4.8,
    reviews: 24
  },
  {
    id: "CLS-002",
    title: "Digital Art Masterclass",
    instructor: {
      name: "Grace Tembo",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace",
      rating: 4.7
    },
    type: "recorded",
    status: "active",
    category: "Digital Art",
    level: "Intermediate",
    price: 200,
    currency: "ZMW",
    capacity: 100,
    enrolled: 67,
    startDate: "2024-03-01",
    endDate: "2024-06-01",
    schedule: "Self-paced",
    duration: "20 hours",
    location: "Online",
    description: "Master digital art tools and techniques including Procreate, Photoshop, and Illustrator.",
    modules: 20,
    completedModules: 8,
    rating: 4.9,
    reviews: 45
  },
  {
    id: "CLS-003",
    title: "Portrait Drawing Workshop",
    instructor: {
      name: "James Phiri",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      rating: 4.8
    },
    type: "in-person",
    status: "upcoming",
    category: "Drawing",
    level: "All Levels",
    price: 100,
    currency: "ZMW",
    capacity: 15,
    enrolled: 12,
    startDate: "2024-04-01",
    endDate: "2024-04-03",
    schedule: "Sat, Sun - 9:00 AM",
    duration: "6 hours",
    location: "Lusaka Art Center",
    description: "Intensive weekend workshop focusing on portrait drawing techniques and proportions.",
    modules: 4,
    completedModules: 0,
    rating: 4.6,
    reviews: 18
  },
  {
    id: "CLS-004",
    title: "Watercolor Techniques",
    instructor: {
      name: "Sarah Banda",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      rating: 4.6
    },
    type: "live",
    status: "completed",
    category: "Painting",
    level: "Beginner",
    price: 120,
    currency: "ZMW",
    capacity: 25,
    enrolled: 25,
    startDate: "2024-02-01",
    endDate: "2024-03-01",
    schedule: "Tue, Thu - 2:00 PM",
    duration: "1.5 hours",
    location: "Online (Zoom)",
    description: "Explore watercolor techniques from wet-on-wet to dry brush methods.",
    modules: 8,
    completedModules: 8,
    rating: 4.7,
    reviews: 32
  }
];

const enrollments = [
  {
    id: "ENR-001",
    classTitle: "Oil Painting Fundamentals",
    student: "David Lungu",
    enrolledDate: "2024-03-15",
    progress: 25,
    status: "active",
    lastAccessed: "2024-03-20"
  },
  {
    id: "ENR-002",
    classTitle: "Digital Art Masterclass",
    student: "Emily Tembo",
    enrolledDate: "2024-03-10",
    progress: 40,
    status: "active",
    lastAccessed: "2024-03-19"
  },
  {
    id: "ENR-003",
    classTitle: "Portrait Drawing Workshop",
    student: "Michael Zimba",
    enrolledDate: "2024-03-18",
    progress: 0,
    status: "pending",
    lastAccessed: "-"
  }
];

const upcomingSessions = [
  {
    id: "SES-001",
    classTitle: "Oil Painting Fundamentals",
    date: "2024-03-25",
    time: "10:00 AM",
    duration: "2 hours",
    topic: "Introduction to Oil Painting",
    type: "live"
  },
  {
    id: "SES-002",
    classTitle: "Digital Art Masterclass",
    date: "2024-03-26",
    time: "2:00 PM",
    duration: "1.5 hours",
    topic: "Color Theory in Digital Art",
    type: "live"
  },
  {
    id: "SES-003",
    classTitle: "Portrait Drawing Workshop",
    date: "2024-04-01",
    time: "9:00 AM",
    duration: "6 hours",
    topic: "Facial Proportions",
    type: "in-person"
  }
];

export default function ClassManagement() {
  const [activeTab, setActiveTab] = useState("classes");
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "upcoming": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-gray-100 text-gray-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "live": return <Video className="h-4 w-4 text-red-500" />;
      case "recorded": return <Play className="h-4 w-4 text-blue-500" />;
      case "in-person": return <MapPin className="h-4 w-4 text-green-500" />;
      default: return <BookOpen className="h-4 w-4 text-gray-500" />;
    }
  };

  const activeClasses = classes.filter(c => c.status === "active" || c.status === "upcoming");
  const completedClasses = classes.filter(c => c.status === "completed");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Class Management</h1>
              <p className="text-gray-600 mt-1">Manage art classes, workshops, and courses</p>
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
                Create Class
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
                  <p className="text-sm text-gray-600">Total Classes</p>
                  <p className="text-2xl font-bold">{classes.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Students</p>
                  <p className="text-2xl font-bold">122</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Upcoming Sessions</p>
                  <p className="text-2xl font-bold">{upcomingSessions.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold">ZMW 18,400</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger value="classes" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BookOpen className="h-4 w-4 mr-2" />
              Classes ({classes.length})
            </TabsTrigger>
            <TabsTrigger value="schedule" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </TabsTrigger>
            <TabsTrigger value="students" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <Users className="h-4 w-4 mr-2" />
              Students
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Classes Tab */}
          <TabsContent value="classes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Class List */}
              <div className="lg:col-span-2 space-y-4">
                {classes.map((cls) => (
                  <Card 
                    key={cls.id} 
                    className={`hover:shadow-lg transition-shadow cursor-pointer ${selectedClass === cls.id ? 'ring-2 ring-purple-500' : ''}`}
                    onClick={() => setSelectedClass(cls.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            {getTypeIcon(cls.type)}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{cls.title}</h3>
                            <p className="text-sm text-gray-500">by {cls.instructor.name}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(cls.status)}>
                          {cls.status}
                        </Badge>
                      </div>

                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{cls.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span>ZMW {cls.price}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="h-4 w-4" />
                          <span>{cls.enrolled}/{cls.capacity}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>{cls.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{cls.rating} ({cls.reviews})</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {cls.startDate}
                          </span>
                          <Badge variant="outline">{cls.level}</Badge>
                          <Badge variant="outline">{cls.category}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Class Details Sidebar */}
              <div className="space-y-6">
                {selectedClass ? (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle>Class Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {(() => {
                          const cls = classes.find(c => c.id === selectedClass);
                          if (!cls) return null;
                          return (
                            <>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage src={cls.instructor.avatar} />
                                  <AvatarFallback>{cls.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{cls.instructor.name}</p>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                    <span className="text-sm text-gray-600">{cls.instructor.rating}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Enrolled</span>
                                  <span className="font-medium">{cls.enrolled}/{cls.capacity}</span>
                                </div>
                                <Progress value={(cls.enrolled / cls.capacity) * 100} className="h-2" />
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">Modules</span>
                                  <span className="font-medium">{cls.completedModules}/{cls.modules}</span>
                                </div>
                                <Progress value={(cls.completedModules / cls.modules) * 100} className="h-2" />
                              </div>

                              <div className="pt-4 border-t space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <Calendar className="h-4 w-4 text-gray-400" />
                                  <span>{cls.startDate} - {cls.endDate}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span>{cls.schedule}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin className="h-4 w-4 text-gray-400" />
                                  <span>{cls.location}</span>
                                </div>
                              </div>

                              <div className="flex gap-2 pt-4">
                                <Button className="flex-1" size="sm">
                                  <Video className="h-4 w-4 mr-1" />
                                  Start Class
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Settings className="h-4 w-4" />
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
                          <UserPlus className="h-4 w-4 mr-2" />
                          Add Students
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Materials
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Send Announcement
                        </Button>
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <Award className="h-4 w-4 mr-2" />
                          Issue Certificates
                        </Button>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-6 text-center text-gray-500">
                      <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Select a class to view details</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Upcoming Sessions</CardTitle>
                    <CardDescription>Scheduled class sessions</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Session
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          {getTypeIcon(session.type)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{session.classTitle}</p>
                          <p className="text-sm text-gray-500">{session.topic}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {session.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {session.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {session.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          <Video className="h-4 w-4 mr-1" />
                          Start
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Student Enrollments</CardTitle>
                    <CardDescription>Manage student enrollments and progress</CardDescription>
                  </div>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Enroll Student
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Student</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Class</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Enrolled</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Progress</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Last Accessed</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrollments.map((enrollment) => (
                        <tr key={enrollment.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{enrollment.student}</td>
                          <td className="py-3 px-4">{enrollment.classTitle}</td>
                          <td className="py-3 px-4 text-gray-600">{enrollment.enrolledDate}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Progress value={enrollment.progress} className="h-2 w-20" />
                              <span className="text-sm text-gray-600">{enrollment.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(enrollment.status)}>
                              {enrollment.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{enrollment.lastAccessed}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MessageSquare className="h-4 w-4" />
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

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Completion Rate</p>
                      <p className="text-2xl font-bold">78%</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg. Rating</p>
                      <p className="text-2xl font-bold">4.7</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Students</p>
                      <p className="text-2xl font-bold">122</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Revenue</p>
                      <p className="text-2xl font-bold">ZMW 18.4K</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Class Performance</CardTitle>
                <CardDescription>Enrollment and completion statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classes.map((cls) => (
                    <div key={cls.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          {getTypeIcon(cls.type)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{cls.title}</p>
                          <p className="text-sm text-gray-500">{cls.instructor.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Enrolled</p>
                          <p className="font-semibold">{cls.enrolled}/{cls.capacity}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Rating</p>
                          <p className="font-semibold">{cls.rating}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Revenue</p>
                          <p className="font-semibold">ZMW {(cls.price * cls.enrolled).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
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
