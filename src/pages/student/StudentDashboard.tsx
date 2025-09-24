import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Award,
  Calendar,
  TrendingUp,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  BookOpen
} from "lucide-react";

export default function StudentDashboard() {
  const attendanceOverview = {
    overall: 87.5,
    thisMonth: 92.3,
    target: 85.0,
    daysPresent: 156,
    totalDays: 178,
  };

  const subjects = [
    {
      name: "Mathematics",
      attendance: 92.5,
      present: 37,
      total: 40,
      status: "excellent",
    },
    {
      name: "Physics", 
      attendance: 88.2,
      present: 30,
      total: 34,
      status: "good",
    },
    {
      name: "Chemistry",
      attendance: 82.1,
      present: 23,
      total: 28,
      status: "warning",
    },
    {
      name: "Biology",
      attendance: 95.0,
      present: 38,
      total: 40,
      status: "excellent",
    },
    {
      name: "English",
      attendance: 85.7,
      present: 36,
      total: 42,
      status: "good",
    },
  ];

  const recentAttendance = [
    { date: "Mar 15", status: "present", subject: "Mathematics" },
    { date: "Mar 15", status: "present", subject: "Physics" },
    { date: "Mar 14", status: "absent", subject: "Chemistry" },
    { date: "Mar 14", status: "present", subject: "Biology" },
    { date: "Mar 13", status: "present", subject: "English" },
  ];

  const achievements = [
    {
      title: "Perfect Week",
      description: "100% attendance for the week",
      earned: "Mar 10, 2024",
      icon: Award,
      color: "text-success",
    },
    {
      title: "Monthly Champion",
      description: "Best attendance in February",
      earned: "Feb 28, 2024", 
      icon: Target,
      color: "text-primary",
    },
    {
      title: "Consistency Star", 
      description: "30 days consecutive attendance",
      earned: "Feb 15, 2024",
      icon: CheckCircle,
      color: "text-success",
    },
  ];

  const upcomingClasses = [
    {
      subject: "Mathematics",
      time: "10:15 AM",
      room: "Room 201",
      teacher: "Mr. Johnson",
    },
    {
      subject: "Physics Lab",
      time: "02:00 PM", 
      room: "Lab 3",
      teacher: "Dr. Smith",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, Sarah • Grade 11A • Student ID: STU2024001
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Request Leave
          </Button>
          <Button className="bg-gradient-primary hover:shadow-glow">
            <TrendingUp className="h-4 w-4 mr-2" />
            View Report
          </Button>
        </div>
      </div>

      {/* Attendance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{attendanceOverview.overall}%</p>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
              </div>
              <Progress value={attendanceOverview.overall} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <Calendar className="h-8 w-8 text-primary mx-auto" />
              <div>
                <p className="text-2xl font-bold text-foreground">{attendanceOverview.thisMonth}%</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
              <Badge variant="secondary" className="w-full justify-center">
                Above Target
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <CheckCircle className="h-8 w-8 text-success mx-auto" />
              <div>
                <p className="text-2xl font-bold text-foreground">{attendanceOverview.daysPresent}</p>
                <p className="text-sm text-muted-foreground">Days Present</p>
              </div>
              <p className="text-xs text-muted-foreground">
                out of {attendanceOverview.totalDays} days
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <Target className="h-8 w-8 text-primary mx-auto" />
              <div>
                <p className="text-2xl font-bold text-foreground">{attendanceOverview.target}%</p>
                <p className="text-sm text-muted-foreground">Target Met</p>
              </div>
              <Badge variant="outline" className="w-full justify-center text-success">
                ✓ Achieved
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject-wise Attendance */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2" />
              Subject-wise Attendance
            </CardTitle>
            <CardDescription>
              Your attendance breakdown by subject
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjects.map((subject) => (
                <div key={subject.name} className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-foreground">{subject.name}</h3>
                      <Badge variant={
                        subject.status === 'excellent' ? 'secondary' :
                        subject.status === 'good' ? 'outline' : 'destructive'
                      }>
                        {subject.status}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">{subject.attendance}%</p>
                      <p className="text-xs text-muted-foreground">
                        {subject.present}/{subject.total} classes
                      </p>
                    </div>
                  </div>
                  <Progress value={subject.attendance} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Today's Classes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingClasses.map((classItem, index) => (
                  <div key={index} className="p-3 rounded-lg bg-gradient-secondary border border-border/50">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{classItem.subject}</h4>
                      <Badge variant="outline">{classItem.time}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>{classItem.room} • {classItem.teacher}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentAttendance.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded bg-muted/30">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        record.status === 'present' ? 'bg-success' : 'bg-destructive'
                      }`} />
                      <span className="text-sm text-foreground">{record.subject}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{record.date}</p>
                      <Badge variant={record.status === 'present' ? 'secondary' : 'destructive'} className="text-xs">
                        {record.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Achievements */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="h-5 w-5 mr-2" />
            Recent Achievements
          </CardTitle>
          <CardDescription>
            Your attendance milestones and rewards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="p-4 rounded-lg bg-gradient-accent border border-border/50 hover:shadow-card transition-shadow">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="bg-background p-2 rounded-lg">
                      <Icon className={`h-5 w-5 ${achievement.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground text-sm">{achievement.title}</h4>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Earned: {achievement.earned}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}