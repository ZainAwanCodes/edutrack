import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  UserCheck, 
  Calendar, 
  Clock,
  Users,
  FileText,
  QrCode,
  TrendingUp,
  AlertCircle
} from "lucide-react";

export default function TeacherDashboard() {
  const todayClasses = [
    {
      id: 1,
      subject: "Mathematics",
      grade: "Grade 10A",
      time: "09:00 - 10:00",
      students: 32,
      attended: 28,
      status: "completed",
    },
    {
      id: 2,
      subject: "Physics",
      grade: "Grade 11B", 
      time: "10:15 - 11:15",
      students: 29,
      attended: 0,
      status: "current",
    },
    {
      id: 3,
      subject: "Mathematics",
      grade: "Grade 9C",
      time: "14:00 - 15:00",
      students: 28,
      attended: 0,
      status: "upcoming",
    },
  ];

  const weeklyStats = [
    {
      subject: "Mathematics",
      classes: 12,
      avgAttendance: 87.5,
      trend: "up",
    },
    {
      subject: "Physics", 
      classes: 8,
      avgAttendance: 82.3,
      trend: "down",
    },
    {
      subject: "Chemistry",
      classes: 6,
      avgAttendance: 91.2,
      trend: "up",
    },
  ];

  const pendingTasks = [
    {
      task: "Mark attendance for Grade 10A",
      priority: "high",
      due: "30 minutes ago",
    },
    {
      task: "Submit weekly report",
      priority: "medium", 
      due: "2 hours",
    },
    {
      task: "Review leave requests",
      priority: "low",
      due: "Tomorrow",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, Mr. Johnson • Today is March 15, 2024
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <QrCode className="h-4 w-4 mr-2" />
            QR Scanner
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <UserCheck className="h-4 w-4 mr-2" />
            Mark Attendance
          </Button>
        </div>
      </div>

      {/* Today's Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Classes Today</p>
                <p className="text-2xl font-bold text-foreground mt-1">3</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Students Present</p>
                <p className="text-2xl font-bold text-foreground mt-1">28/32</p>
              </div>
              <Users className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold text-foreground mt-1">87.5%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
                <p className="text-2xl font-bold text-foreground mt-1">{pendingTasks.length}</p>
              </div>
              <FileText className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Today's Classes
            </CardTitle>
            <CardDescription>
              Your class schedule for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayClasses.map((classItem) => (
                <div key={classItem.id} className="p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Badge variant={
                        classItem.status === 'completed' ? 'secondary' :
                        classItem.status === 'current' ? 'default' : 'outline'
                      }>
                        {classItem.status}
                      </Badge>
                      <h3 className="font-semibold text-foreground">{classItem.subject}</h3>
                      <span className="text-sm text-muted-foreground">{classItem.grade}</span>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {classItem.time}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-muted-foreground">
                        Students: {classItem.students}
                      </span>
                      {classItem.status === 'completed' && (
                        <span className="text-sm text-success">
                          Attended: {classItem.attended}/{classItem.students}
                        </span>
                      )}
                    </div>
                    
                    {classItem.status === 'current' && (
                      <Button size="sm" className="bg-gradient-primary">
                        Mark Attendance
                      </Button>
                    )}
                    
                    {classItem.status === 'completed' && (
                      <Progress 
                        value={(classItem.attended / classItem.students) * 100} 
                        className="w-24"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              Pending Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingTasks.map((task, index) => (
                <div key={index} className="p-3 rounded-lg bg-muted/30 border-l-4 border-l-primary">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {task.task}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Due: {task.due}
                      </p>
                    </div>
                    <Badge variant={
                      task.priority === 'high' ? 'destructive' :
                      task.priority === 'medium' ? 'secondary' : 'outline'
                    }>
                      {task.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Performance */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Weekly Performance</CardTitle>
          <CardDescription>
            Attendance statistics for your subjects this week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {weeklyStats.map((stat) => (
              <div key={stat.subject} className="p-4 rounded-lg bg-gradient-secondary">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{stat.subject}</h3>
                  <Badge variant="outline">
                    {stat.classes} classes
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Attendance</span>
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-success' : 'text-destructive'
                    }`}>
                      {stat.avgAttendance}%
                    </span>
                  </div>
                  <Progress value={stat.avgAttendance} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}