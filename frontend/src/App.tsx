import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

// Pages
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import ParentDashboard from "./pages/parent/ParentDashboard";

// Layout
import { AppLayout } from "./components/layout/AppLayout";

const queryClient = new QueryClient();

const App = () => {
  // Set dark mode by default
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Login Route */}
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route path="/admin/*" element={<AppLayout userRole="admin" />}>
              <Route index element={<AdminDashboard />} />
              {/* Add more admin routes here as needed */}
            </Route>
            
            {/* Teacher Routes */}
            <Route path="/teacher/*" element={<AppLayout userRole="teacher" />}>
              <Route index element={<TeacherDashboard />} />
              {/* Add more teacher routes here as needed */}
            </Route>
            
            {/* Student Routes */}
            <Route path="/student/*" element={<AppLayout userRole="student" />}>
              <Route index element={<StudentDashboard />} />
              {/* Add more student routes here as needed */}
            </Route>
            
            {/* Parent Routes */}
            <Route path="/parent/*" element={<AppLayout userRole="parent" />}>
              <Route index element={<ParentDashboard />} />
              {/* Add more parent routes here as needed */}
            </Route>
            
            {/* Default redirect to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
