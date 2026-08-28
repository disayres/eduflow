import { Navigate, Outlet } from "react-router"
import { useAuth } from "@/app/AuthContext"

type Role = "STUDENT" | "TEACHER" | "COUNSELOR" | "ADMIN"

const roleToPath: Record<Role, string> = {
  STUDENT: "/student",
  TEACHER: "/teacher",
  COUNSELOR: "/counselor",
  ADMIN: "/admin",
}

interface ProtectedRouteProps {
  allowedRoles?: Role[]
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles) {
    const hasAccess = user.roles.some((r) => allowedRoles.includes(r as Role))
    if (!hasAccess) {
      const fallback = roleToPath[user.roles[0] as Role] ?? "/login"
      return <Navigate to={fallback} replace />
    }
  }

  return <Outlet />
}