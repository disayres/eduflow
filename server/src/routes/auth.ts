import type { FastifyInstance } from "fastify"
import bcrypt from "bcryptjs"
import { prisma } from "../prisma"

interface RegisterBody {
  email: string
  password: string
  fullName: string
  role: "STUDENT" | "TEACHER" | "COUNSELOR" | "ADMIN"
}

interface LoginBody {
  email: string
  password: string
}

export async function authRoutes(app: FastifyInstance) {
  app.post<{ Body: RegisterBody }>("/api/auth/register", async (request, reply) => {
    const { email, password, fullName, role } = request.body

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return reply.status(409).send({ message: "این ایمیل قبلاً ثبت شده" })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName,
        roles: {
          create: {
            role: {
              connectOrCreate: {
                where: { name: role },
                create: { name: role },
              },
            },
          },
        },
        // اگر نقش دانش‌آموز بود، پروفایل دانش‌آموزی هم بساز
        studentProfile:
          role === "STUDENT" ? { create: {} } : undefined,
        // اگر نقش معلم یا مشاور بود، پروفایل کارمندی بساز
        staffProfile:
          role === "TEACHER" || role === "COUNSELOR" ? { create: {} } : undefined,
      },
      include: {
        roles: { include: { role: true } },
      },
    })

    const token = app.jwt.sign({
      userId: user.id,
      roles: user.roles.map((r) => r.role.name),
    })

    return reply.status(201).send({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        roles: user.roles.map((r) => r.role.name),
      },
    })
  })

  app.post<{ Body: LoginBody }>("/api/auth/login", async (request, reply) => {
    const { email, password } = request.body

    const user = await prisma.user.findUnique({
      where: { email },
      include: { roles: { include: { role: true } } },
    })

    if (!user) {
      return reply.status(401).send({ message: "ایمیل یا رمز عبور اشتباه است" })
    }

    const passwordValid = await bcrypt.compare(password, user.passwordHash)
    if (!passwordValid) {
      return reply.status(401).send({ message: "ایمیل یا رمز عبور اشتباه است" })
    }

    const token = app.jwt.sign({
      userId: user.id,
      roles: user.roles.map((r) => r.role.name),
    })

    return reply.send({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        roles: user.roles.map((r) => r.role.name),
      },
    })
  })
}