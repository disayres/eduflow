import type { FastifyRequest, FastifyReply } from "fastify"

interface JwtPayload {
  userId: string
  roles: string[]
}

declare module "fastify" {
  interface FastifyRequest {
    currentUser?: JwtPayload
  }
}

export async function requireAuth(request: FastifyRequest, reply: FastifyReply) {
  try {
    const payload = await request.jwtVerify<JwtPayload>()
    request.currentUser = payload
  } catch {
    return reply.status(401).send({ message: "لطفاً وارد حساب کاربری خود شوید" })
  }
}