import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User,
  Calendar,
  TrendingDown,
  AlertTriangle,
  FileText,
  Bell,
  Download,
  MessageCircle
} from "lucide-react";

export default function ParentDashboard() {
  const childrenData = [
    {
      name: "Emma Johnson",
      grade: "Grade 10A",
      studentId: "STU2024001",
      attendance: 87.5,
      status: "good",
      recentTrend: "stable",
    },
    {
      name: "Alex Johnson", 
      grade: "Grade 7B",
      studentId: "STU2024002",
      attendance: 72.3,
      status: "concerning",
      recentTrend: "declining",
    },
  ];

  const notifications = [
    {
      id: 1,
      type: "warning",
      message: "Alex has been absent for 2 consecutive days",
      time: "2 hours ago",
      student: "Alex Johnson",
    },
    {
      id: 2,
      type: "info",
      message: "Parent-teacher conference scheduled",
      time: "1 day ago", 
      student: "Emma Johnson",
    },
    {
      id: 3,
      type: "success",
      message: "Emma achieved perfect attendance this week",
      time: "2 days ago",
      student: "Emma Johnson",
    },
  ];

  const upcomingEvents = [
    {
      title: "Parent-Teacher Conference",
      date: "March 20, 2024",
      time: "2:00 PM",
      student: "Emma Johnson",
      teacher: "Mr. Smith",
    },
    {
      title: "School Holiday",
      date: "March 25, 2024", 
      time: "All Day",
      student: "Both",
      teacher: null,
    },
  ];

  const monthlyOverview = {
    totalDays: 22,
    emmaPresent: 20,
    alexPresent: 16,
    emmaPercentage: 90.9,
    alexPercentage: 72.7,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Parent Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, Mrs. Johnson • Monitor your children's attendance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <MessageCircle className="h-4 w-4 mr-2" />
            Contact School
          </Button>
        </div>
      </div>

      {/* Children Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {childrenData.map((child) => (
          <Card key={child.studentId} className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-primary p-2 rounded-full">
                    <User className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{child.name}</CardTitle>
                    <CardDescription>{child.grade} • ID: {child.studentId}</CardDescription>
                  </div>
                </div>
                <Badge variant={
                  child.status === 'good' ? 'secondary' :
                  child.status === 'concerning' ? 'destructive' : 'outline'
                }>
                  {child.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Overall Attendance</span>
                    <span className="text-lg font-bold text-foreground">{child.attendance}%</span>
                  </div>
                  <Progress value={child.attendance} className="h-3" />
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm text-foreground">Recent Trend</span>
                  <div className="flex items-center space-x-2">
                    {child.recentTrend === 'declining' ? (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    ) : (
                      <Calendar className="h-4 w-4 text-success" />
                    )}
                    <span className={`text-sm font-medium ${
                      child.recentTrend === 'declining' ? 'text-destructive' : 'text-success'
                    }`}>
                      {child.recentTrend}
                    </span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  View Detailed Report
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Summary */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              March Summary
            </CardTitle>
            <CardDescription>
              Attendance overview for this month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center p-4 rounded-lg bg-gradient-secondary">
                <p className="text-sm text-muted-foreground">Total School Days</p>
                <p className="text-2xl font-bold text-foreground">{monthlyOverview.totalDays}</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="text-sm font-medium text-foreground">Emma</p>
                    <p className="text-xs text-muted-foreground">
                      {monthlyOverview.emmaPresent}/{monthlyOverview.totalDays} days
                    </p>
                  </div>
                  <Badge variant="secondary">{monthlyOverview.emmaPercentage}%</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="text-sm font-medium text-foreground">Alex</p>
                    <p className="text-xs text-muted-foreground">
                      {monthlyOverview.alexPresent}/{monthlyOverview.totalDays} days
                    </p>
                  </div>
                  <Badge variant="destructive">{monthlyOverview.alexPercentage}%</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="p-3 rounded-lg border-l-4 border-l-primary bg-muted/30">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {notification.type === 'warning' && <AlertTriangle className="h-4 w-4 text-warning" />}
                      {notification.type === 'info' && <Bell className="h-4 w-4 text-primary" />}
                      {notification.type === 'success' && <Calendar className="h-4 w-4 text-success" />}
                      <Badge variant="outline" className="text-xs">
                        {notification.student}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                  </div>
                  <p className="text-sm text-foreground">{notification.message}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-3 rounded-lg bg-gradient-accent">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground">{event.title}</h4>
                    <Badge variant="outline">{event.student}</Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      {event.date} at {event.time}
                    </p>
                    {event.teacher && (
                      <p className="text-xs text-muted-foreground">
                        with {event.teacher}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks for parents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span>Request Leave</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Download className="h-6 w-6" />
              <span>Download Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <MessageCircle className="h-6 w-6" />
              <span>Message Teacher</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span>School Calendar</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}