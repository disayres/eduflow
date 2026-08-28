import type { FastifyInstance } from "fastify"
import { prisma } from "../prisma"
import { requireAuth } from "../auth-hook"

interface CreateTaskBody {
  title: string
  subject: string
  dueAt?: string
}

interface UpdateTaskBody {
  status?: "PENDING" | "DONE"
  title?: string
  subject?: string
  dueAt?: string
}

async function getStudentProfileOrFail(userId: string) {
  const profile = await prisma.studentProfile.findUnique({ where: { userId } })
  return profile
}

export async function taskRoutes(app: FastifyInstance) {
  // لیست تسک‌های دانش‌آموز فعلی
  app.get("/api/tasks", { preHandler: requireAuth }, async (request, reply) => {
    const profile = await getStudentProfileOrFail(request.currentUser!.userId)
    if (!profile) {
      return reply.status(403).send({ message: "این حساب پروفایل دانش‌آموزی ندارد" })
    }

    const tasks = await prisma.task.findMany({
      where: { studentId: profile.id },
      orderBy: { createdAt: "desc" },
    })

    return tasks
  })

  // ساخت تسک جدید
  app.post<{ Body: CreateTaskBody }>(
    "/api/tasks",
    { preHandler: requireAuth },
    async (request, reply) => {
      const profile = await getStudentProfileOrFail(request.currentUser!.userId)
      if (!profile) {
        return reply.status(403).send({ message: "این حساب پروفایل دانش‌آموزی ندارد" })
      }

      const { title, subject, dueAt } = request.body

      const task = await prisma.task.create({
        data: {
          studentId: profile.id,
          title,
          subject,
          dueAt: dueAt ? new Date(dueAt) : undefined,
        },
      })

      return reply.status(201).send(task)
    }
  )

  // آپدیت تسک (مثلاً toggle کردن status)
  app.patch<{ Params: { id: string }; Body: UpdateTaskBody }>(
    "/api/tasks/:id",
    { preHandler: requireAuth },
    async (request, reply) => {
      const profile = await getStudentProfileOrFail(request.currentUser!.userId)
      if (!profile) {
        return reply.status(403).send({ message: "این حساب پروفایل دانش‌آموزی ندارد" })
      }

      const existing = await prisma.task.findUnique({ where: { id: request.params.id } })
      if (!existing || existing.studentId !== profile.id) {
        return reply.status(404).send({ message: "تسک پیدا نشد" })
      }

      const updated = await prisma.task.update({
        where: { id: request.params.id },
        data: {
          ...request.body,
          dueAt: request.body.dueAt ? new Date(request.body.dueAt) : undefined,
        },
      })

      return updated
    }
  )

  // حذف تسک
  app.delete<{ Params: { id: string } }>(
    "/api/tasks/:id",
    { preHandler: requireAuth },
    async (request, reply) => {
      const profile = await getStudentProfileOrFail(request.currentUser!.userId)
      if (!profile) {
        return reply.status(403).send({ message: "این حساب پروفایل دانش‌آموزی ندارد" })
      }

      const existing = await prisma.task.findUnique({ where: { id: request.params.id } })
      if (!existing || existing.studentId !== profile.id) {
        return reply.status(404).send({ message: "تسک پیدا نشد" })
      }

      await prisma.task.delete({ where: { id: request.params.id } })
      return reply.status(204).send()
    }
  )
}