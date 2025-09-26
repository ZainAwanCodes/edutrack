import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  TrendingUp,
  UserCheck,
  AlertTriangle,
  Download,
  Plus
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Students",
      value: "1,234",
      change: "+5.2%",
      trend: "up",
      icon: Users,
    },
    {
      title: "Total Teachers", 
      value: "48",
      change: "+2.1%",
      trend: "up",
      icon: GraduationCap,
    },
    {
      title: "Today's Attendance",
      value: "92.5%",
      change: "+1.3%",
      trend: "up",
      icon: UserCheck,
    },
    {
      title: "Active Classes",
      value: "24",
      change: "0%",
      trend: "neutral",
      icon: Calendar,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New student registered",
      user: "Sarah Johnson",
      time: "2 minutes ago",
      type: "success",
    },
    {
      id: 2,
      action: "Attendance marked for Class 10A",
      user: "Mr. Smith",
      time: "15 minutes ago",
      type: "info",
    },
    {
      id: 3,
      action: "Low attendance alert",
      user: "System",
      time: "1 hour ago",
      type: "warning",
    },
    {
      id: 4,
      action: "Monthly report generated",
      user: "Admin",
      time: "2 hours ago",
      type: "success",
    },
  ];

  const lowAttendanceAlerts = [
    {
      student: "Emma Thompson",
      class: "Grade 9B",
      attendance: "65%",
      status: "critical",
    },
    {
      student: "Michael Davis",
      class: "Grade 10A", 
      attendance: "72%",
      status: "warning",
    },
    {
      student: "Lisa Anderson",
      class: "Grade 11C",
      attendance: "78%",
      status: "warning",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your school's attendance system
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <Plus className="h-4 w-4 mr-2" />
            Quick Add
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="shadow-card hover:shadow-elegant transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={`h-3 w-3 mr-1 ${
                        stat.trend === 'up' ? 'text-success' : 
                        stat.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                      }`} />
                      <span className={`text-xs font-medium ${
                        stat.trend === 'up' ? 'text-success' : 
                        stat.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                      }`}>
                        {stat.change} from last month
                      </span>
                    </div>
                  </div>
                  <div className="bg-gradient-secondary p-3 rounded-xl">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              Recent Activities
            </CardTitle>
            <CardDescription>
              Latest actions and updates in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-success' :
                    activity.type === 'warning' ? 'bg-warning' : 'bg-primary'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground font-medium truncate">
                      {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      by {activity.user} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Attendance Alerts */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
              Attendance Alerts
            </CardTitle>
            <CardDescription>
              Students with concerning attendance rates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowAttendanceAlerts.map((alert, index) => (
                <div key={index} className="p-3 rounded-lg bg-muted/30 border-l-4 border-warning">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {alert.student}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {alert.class}
                      </p>
                    </div>
                    <Badge variant={alert.status === 'critical' ? 'destructive' : 'secondary'}>
                      {alert.attendance}
                    </Badge>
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
            Common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Manage Students</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <GraduationCap className="h-6 w-6" />
              <span>Manage Teachers</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span>Class Schedule</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>Generate Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}