import { 
  BarChart3, 
  Users, 
  UserCheck, 
  Calendar,
  FileText,
  Settings,
  Home,
  GraduationCap,
  ClipboardList,
  TrendingUp,
  Bell,
  Award
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  userRole: "admin" | "teacher" | "student" | "parent";
}

const navigationItems = {
  admin: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: Home,
    },
    {
      title: "Students",
      url: "/admin/students",
      icon: Users,
    },
    {
      title: "Teachers",
      url: "/admin/teachers", 
      icon: GraduationCap,
    },
    {
      title: "Classes",
      url: "/admin/classes",
      icon: Calendar,
    },
    {
      title: "Reports",
      url: "/admin/reports",
      icon: FileText,
    },
    {
      title: "Analytics",
      url: "/admin/analytics",
      icon: BarChart3,
    },
    {
      title: "Settings",
      url: "/admin/settings",
      icon: Settings,
    },
  ],
  teacher: [
    {
      title: "Dashboard",
      url: "/teacher",
      icon: Home,
    },
    {
      title: "Mark Attendance",
      url: "/teacher/attendance",
      icon: UserCheck,
    },
    {
      title: "My Classes",
      url: "/teacher/classes",
      icon: Calendar,
    },
    {
      title: "Reports",
      url: "/teacher/reports",
      icon: FileText,
    },
    {
      title: "Analytics",
      url: "/teacher/analytics",
      icon: TrendingUp,
    },
  ],
  student: [
    {
      title: "Dashboard",
      url: "/student",
      icon: Home,
    },
    {
      title: "My Attendance",
      url: "/student/attendance",
      icon: ClipboardList,
    },
    {
      title: "Leave Requests",
      url: "/student/leave",
      icon: Calendar,
    },
    {
      title: "Achievements",
      url: "/student/achievements",
      icon: Award,
    },
  ],
  parent: [
    {
      title: "Dashboard",
      url: "/parent",
      icon: Home,
    },
    {
      title: "Child's Attendance",
      url: "/parent/attendance",
      icon: ClipboardList,
    },
    {
      title: "Reports",
      url: "/parent/reports",
      icon: FileText,
    },
    {
      title: "Notifications",
      url: "/parent/notifications",
      icon: Bell,
    },
  ],
};

export function AppSidebar({ userRole }: AppSidebarProps) {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  
  const items = navigationItems[userRole];
  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar className={cn(
      "border-r border-sidebar-border transition-all duration-300",
      state === "collapsed" ? "w-16" : "w-64"
    )}>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-primary p-2 rounded-lg shadow-glow">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          {state === "expanded" && (
            <div>
              <h1 className="font-bold text-sidebar-foreground">EduTrack</h1>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{userRole} Portal</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {state === "expanded" && (
            <SidebarGroupLabel className="text-sidebar-foreground/60">
              Navigation
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className={({ isActive }) =>
                        cn(
                          "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200",
                          isActive 
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium shadow-card" 
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                        )
                      }
                    >
                      <item.icon className={cn(
                        "shrink-0 transition-colors",
                        state === "collapsed" ? "h-5 w-5" : "h-4 w-4"
                      )} />
                      {state === "expanded" && <span className="truncate">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}