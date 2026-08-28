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

export interface Task {
  id: string
  studentId: string
  title: string
  subject: string
  dueAt: string | null
  status: "PENDING" | "DONE"
  createdAt: string
  updatedAt: string
}

interface CreateTaskPayload {
  title: string
  subject: string
  dueAt?: string
}

interface UpdateTaskPayload {
  status?: "PENDING" | "DONE"
  title?: string
  subject?: string
}

function getToken(): string | null {
  const raw = localStorage.getItem("eduflow_auth")
  if (!raw) return null
  try {
    return JSON.parse(raw).token ?? null
  } catch {
    return null
  }
}

function authHeaders(): HeadersInit {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.message ?? "خطایی رخ داد")
  }
  if (res.status === 204) return undefined as T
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

  tasks: {
    list: () =>
      fetch(`${API_BASE_URL}/api/tasks`, {
        headers: { ...authHeaders() },
      }).then((res) => handleResponse<Task[]>(res)),

    create: (payload: CreateTaskPayload) =>
      fetch(`${API_BASE_URL}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(payload),
      }).then((res) => handleResponse<Task>(res)),

    update: (id: string, payload: UpdateTaskPayload) =>
      fetch(`${API_BASE_URL}/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(payload),
      }).then((res) => handleResponse<Task>(res)),

    remove: (id: string) =>
      fetch(`${API_BASE_URL}/api/tasks/${id}`, {
        method: "DELETE",
        headers: { ...authHeaders() },
      }).then((res) => handleResponse<void>(res)),
  },
}