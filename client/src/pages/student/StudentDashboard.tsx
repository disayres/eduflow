import { CheckCircle2, Circle, Flame, Timer } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// داده‌ی فرضی — بعداً از API واقعی جایگزین می‌شود
const mockTasks = [
  { id: 1, title: "حل تمرین‌های فصل ۴ ریاضی", done: true },
  { id: 2, title: "مطالعه فصل ۳ زیست‌شناسی", done: true },
  { id: 3, title: "نوشتن انشا برای کلاس ادبیات", done: false },
  { id: 4, title: "تمرین لغات زبان انگلیسی", done: false },
]

const mockStats = {
  completedToday: mockTasks.filter((t) => t.done).length,
  totalToday: mockTasks.length,
  streakDays: 5,
  studyMinutesToday: 95,
}

export function StudentDashboard() {
  const progressPercent = Math.round(
    (mockStats.completedToday / mockStats.totalToday) * 100
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">سلام 👋</h2>
        <p className="text-muted-foreground">
          این خلاصه‌ی برنامه امروز توئه
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              پیشرفت امروز
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.completedToday} از {mockStats.totalToday}
            </div>
            <p className="text-xs text-muted-foreground">
              {progressPercent}٪ تسک‌های امروز انجام شده
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              زمان مطالعه امروز
            </CardTitle>
            <Timer className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.studyMinutesToday} دقیقه
            </div>
            <p className="text-xs text-muted-foreground">
              نسبت به دیروز بهتر شدی
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              رکورد پیوسته
            </CardTitle>
            <Flame className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.streakDays} روز
            </div>
            <p className="text-xs text-muted-foreground">
              همینطور ادامه بده
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>تسک‌های امروز</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {mockTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 rounded-md border p-3"
            >
              {task.done ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
              )}
              <span
                className={
                  task.done
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }
              >
                {task.title}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}