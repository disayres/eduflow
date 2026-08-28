import { createBrowserRouter, Navigate } from "react-router"
import { AppShell } from "@/components/layout/AppShell"
import { ProtectedRoute } from "@/app/ProtectedRoute"
import { Placeholder } from "@/pages/Placeholder"
import { StudentDashboard } from "@/pages/student/StudentDashboard"
import { Tasks } from "@/pages/student/Tasks"
import { Timer } from "@/pages/student/Timer"
import { Progress } from "@/pages/student/Progress"
import { Login } from "@/pages/auth/Login"
import { Register } from "@/pages/auth/Register"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/student" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    element: <ProtectedRoute allowedRoles={["STUDENT"]} />,
    children: [
      {
        path: "/student",
        element: <AppShell />,
        children: [
          { index: true, element: <StudentDashboard /> },
          { path: "tasks", element: <Tasks /> },
          { path: "timer", element: <Timer /> },
          { path: "progress", element: <Progress /> },
          { path: "daily-report", element: <Placeholder /> },
          { path: "content", element: <Placeholder /> },
          { path: "courses", element: <Placeholder /> },
          { path: "exams", element: <Placeholder /> },
          { path: "feedback", element: <Placeholder /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["COUNSELOR"]} />,
    children: [
      {
        path: "/counselor",
        element: <AppShell />,
        children: [
          { index: true, element: <Placeholder /> },
          { path: "pending-reports", element: <Placeholder /> },
          { path: "plans", element: <Placeholder /> },
          { path: "tasks", element: <Placeholder /> },
          { path: "reports", element: <Placeholder /> },
          { path: "feedback", element: <Placeholder /> },
          { path: "analytics", element: <Placeholder /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["TEACHER"]} />,
    children: [
      {
        path: "/teacher",
        element: <AppShell />,
        children: [
          { index: true, element: <Placeholder /> },
          { path: "assignments", element: <Placeholder /> },
          { path: "exams", element: <Placeholder /> },
          { path: "question-bank", element: <Placeholder /> },
          { path: "content", element: <Placeholder /> },
          { path: "analytics", element: <Placeholder /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        element: <AppShell />,
        children: [
          { path: "users", element: <Placeholder /> },
          { path: "staff", element: <Placeholder /> },
          { path: "content", element: <Placeholder /> },
          { path: "courses", element: <Placeholder /> },
          { path: "organizations", element: <Placeholder /> },
          { path: "settings", element: <Placeholder /> },
        ],
      },
    ],
  },
])