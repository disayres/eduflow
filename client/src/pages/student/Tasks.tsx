import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { CheckCircle2, Circle, Loader2, Trash2, Plus } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { api, type Task } from "@/lib/api"

export function Tasks() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState("")
  const [subject, setSubject] = useState("")

  const { data: tasks, isLoading, isError } = useQuery({
    queryKey: ["tasks"],
    queryFn: api.tasks.list,
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["tasks"] })

  const createMutation = useMutation({
    mutationFn: api.tasks.create,
    onSuccess: () => {
      invalidate()
      setTitle("")
      setSubject("")
    },
  })

  const toggleMutation = useMutation({
    mutationFn: (task: Task) =>
      api.tasks.update(task.id, {
        status: task.status === "DONE" ? "PENDING" : "DONE",
      }),
    onSuccess: invalidate,
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.tasks.remove(id),
    onSuccess: invalidate,
  })

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !subject.trim()) return
    createMutation.mutate({ title, subject })
  }

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    )
  }

  if (isError || !tasks) {
    return (
      <p className="text-sm text-destructive">
        خطا در دریافت تسک‌ها. لطفاً دوباره تلاش کنید.
      </p>
    )
  }

  const pendingTasks = tasks.filter((t) => t.status === "PENDING")
  const doneTasks = tasks.filter((t) => t.status === "DONE")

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
          <CardTitle className="text-base">افزودن تسک جدید</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="عنوان تسک"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="درس"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm sm:w-40"
            />
            <Button type="submit" disabled={createMutation.isPending}>
              <Plus className="ms-2 h-4 w-4" />
              افزودن
            </Button>
          </form>
        </CardContent>
      </Card>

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
            <TaskRow
              key={task.id}
              task={task}
              onToggle={() => toggleMutation.mutate(task)}
              onDelete={() => deleteMutation.mutate(task.id)}
            />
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
              <TaskRow
                key={task.id}
                task={task}
                onToggle={() => toggleMutation.mutate(task)}
                onDelete={() => deleteMutation.mutate(task.id)}
              />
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
  onDelete,
}: {
  task: Task
  onToggle: () => void
  onDelete: () => void
}) {
  const isDone = task.status === "DONE"

  return (
    <div className="flex items-center gap-3 rounded-md border p-3">
      <button
        type="button"
        onClick={onToggle}
        className="flex flex-1 items-center gap-3 text-start"
      >
        {isDone ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
        ) : (
          <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
        )}

        <div className="flex flex-1 flex-col">
          <span
            className={cn(
              "text-sm font-medium",
              isDone ? "text-muted-foreground line-through" : "text-foreground"
            )}
          >
            {task.title}
          </span>
          <span className="text-xs text-muted-foreground">{task.subject}</span>
        </div>
      </button>

      <button
        type="button"
        onClick={onDelete}
        className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        aria-label="حذف تسک"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}