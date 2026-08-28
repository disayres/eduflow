import { useState } from "react"
import { CheckCircle2, Circle, Clock } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Task {
  id: number
  title: string
  subject: string
  dueTime: string
  done: boolean
}

// داده‌ی فرضی — بعداً از API واقعی جایگزین می‌شود
const initialTasks: Task[] = [
  { id: 1, title: "حل تمرین‌های فصل ۴ ریاضی", subject: "ریاضی", dueTime: "امروز، ۱۶:۰۰", done: true },
  { id: 2, title: "مطالعه فصل ۳ زیست‌شناسی", subject: "زیست‌شناسی", dueTime: "امروز، ۱۸:۰۰", done: true },
  { id: 3, title: "نوشتن انشا برای کلاس ادبیات", subject: "ادبیات", dueTime: "امروز، ۲۰:۰۰", done: false },
  { id: 4, title: "تمرین لغات زبان انگلیسی", subject: "زبان انگلیسی", dueTime: "فردا، ۱۰:۰۰", done: false },
  { id: 5, title: "حل نمونه‌سوال فیزیک", subject: "فیزیک", dueTime: "فردا، ۱۴:۰۰", done: false },
]

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  const pendingTasks = tasks.filter((t) => !t.done)
  const doneTasks = tasks.filter((t) => t.done)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">تسک‌های من</h2>
        <p className="text-muted-foreground">
          {pendingTasks.length} تسک باقی‌مانده از {tasks.length} تسک
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">در انتظار انجام</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {pendingTasks.length === 0 && (
            <p className="text-sm text-muted-foreground">
              همه تسک‌ها انجام شده! 🎉
            </p>
          )}
          {pendingTasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} />
          ))}
        </CardContent>
      </Card>

      {doneTasks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">انجام‌شده</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {doneTasks.map((task) => (
              <TaskRow key={task.id} task={task} onToggle={toggleTask} />
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function TaskRow({
  task,
  onToggle,
}: {
  task: Task
  onToggle: (id: number) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(task.id)}
      className="flex items-center gap-3 rounded-md border p-3 text-start transition-colors hover:bg-muted"
    >
      {task.done ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
      ) : (
        <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
      )}

      <div className="flex flex-1 flex-col">
        <span
          className={cn(
            "text-sm font-medium",
            task.done ? "text-muted-foreground line-through" : "text-foreground"
          )}
        >
          {task.title}
        </span>
        <span className="text-xs text-muted-foreground">{task.subject}</span>
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        <span>{task.dueTime}</span>
      </div>
    </button>
  )
}