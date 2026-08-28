import { Outlet } from "react-router"
import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"
import { useAuth } from "@/app/AuthContext"

export function AppShell() {
  const { user } = useAuth()

  if (!user) return null

  const role = user.roles[0].toLowerCase() as
    | "student"
    | "counselor"
    | "teacher"
    | "admin"

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="EduFlow" userName={user.fullName} />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}