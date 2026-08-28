import "dotenv/config"
import Fastify from "fastify"
import cors from "@fastify/cors"
import jwt from "@fastify/jwt"
import { prisma } from "./prisma"
import { authRoutes } from "./routes/auth"
import { taskRoutes } from "./routes/tasks"

const app = Fastify({
  logger: true,
})

const start = async () => {
await app.register(cors, {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PATCH", "DELETE", "PUT"],
})
  await app.register(jwt, {
    secret: process.env.JWT_SECRET!,
  })

  app.get("/health", async () => {
    return { status: "ok" }
  })

  app.get("/api/users", async () => {
    const users = await prisma.user.findMany({
      include: {
        roles: {
          include: { role: true },
        },
      },
    })
    return users
  })

  await app.register(authRoutes)
  await app.register(taskRoutes)

  try {
    await app.listen({ port: 3000 })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()