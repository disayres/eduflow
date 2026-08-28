import { NavLink } from "react-router"
import {
  LayoutDashboard,
  ListChecks,
  Timer,
  TrendingUp,
  FileText,
  BookOpen,
  GraduationCap,
  ClipboardList,
  MessageSquare,
  Users,
  Bell,
  BarChart3,
  FolderKanban,
  Settings,
  Building2,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Role = "student" | "counselor" | "teacher" | "admin"

interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

const navByRole: Record<Role, NavItem[]> = {
  student: [
    { label: "برنامه امروز", to: "/student", icon: LayoutDashboard },
    { label: "تسک‌ها", to: "/student/tasks", icon: ListChecks },
    { label: "تایمر", to: "/student/timer", icon: Timer },
    { label: "پیشرفت", to: "/student/progress", icon: TrendingUp },
    { label: "گزارش روزانه", to: "/student/daily-report", icon: FileText },
    { label: "محتوای آموزشی", to: "/student/content", icon: BookOpen },
    { label: "دوره‌ها", to: "/student/courses", icon: GraduationCap },
    { label: "آزمون‌ها", to: "/student/exams", icon: ClipboardList },
    { label: "بازخورد", to: "/student/feedback", icon: MessageSquare },
  ],
  counselor: [
    { label: "دانش‌آموزان", to: "/counselor", icon: Users },
    { label: "گزارش‌های در انتظار", to: "/counselor/pending-reports", icon: Bell },
    { label: "برنامه‌ها", to: "/counselor/plans", icon: FolderKanban },
    { label: "تسک‌ها", to: "/counselor/tasks", icon: ListChecks },
    { label: "بررسی گزارش", to: "/counselor/reports", icon: FileText },
    { label: "بازخورد", to: "/counselor/feedback", icon: MessageSquare },
    { label: "آنالیتیکس", to: "/counselor/analytics", icon: BarChart3 },
  ],
  teacher: [
    { label: "دانش‌آموزان", to: "/teacher", icon: Users },
    { label: "تکالیف", to: "/teacher/assignments", icon: ClipboardList },
    { label: "آزمون‌ها", to: "/teacher/exams", icon: FileText },
    { label: "بانک سوال", to: "/teacher/question-bank", icon: BookOpen },
    { label: "محتوا", to: "/teacher/content", icon: FolderKanban },
    { label: "آنالیتیکس", to: "/teacher/analytics", icon: BarChart3 },
  ],
  admin: [
    { label: "کاربران", to: "/admin/users", icon: Users },
    { label: "کارمندان", to: "/admin/staff", icon: Building2 },
    { label: "محتوا", to: "/admin/content", icon: FolderKanban },
    { label: "دوره‌ها", to: "/admin/courses", icon: GraduationCap },
    { label: "سازمان‌ها", to: "/admin/organizations", icon: Building2 },
    { label: "تنظیمات", to: "/admin/settings", icon: Settings },
  ],
}

interface SidebarProps {
  role: Role
}

export function Sidebar({ role }: SidebarProps) {
  const items = navByRole[role]

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-e bg-background">
      <div className="flex h-16 items-center gap-2 border-b px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold">
          E
        </div>
        <span className="text-lg font-semibold">EduFlow</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === `/${role}`}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}