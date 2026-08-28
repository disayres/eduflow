const API_BASE_URL = "http://localhost:3000"

interface LoginPayload {
  email: string
  password: string
}

interface RegisterPayload {
  email: string
  password: string
  fullName: string
  role: "STUDENT" | "TEACHER" | "COUNSELOR" | "ADMIN"
}

interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    fullName: string
    roles: string[]
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.message ?? "خطایی رخ داد")
  }
  return res.json()
}

export const api = {
  auth: {
    login: (payload: LoginPayload) =>
      fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then((res) => handleResponse<AuthResponse>(res)),

    register: (payload: RegisterPayload) =>
      fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then((res) => handleResponse<AuthResponse>(res)),
  },
}