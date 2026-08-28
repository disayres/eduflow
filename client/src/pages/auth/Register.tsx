import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useNavigate, Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/lib/api"
import { useAuth } from "@/app/AuthContext"

const roleOptions = [
  { value: "STUDENT", label: "دانش‌آموز" },
  { value: "TEACHER", label: "معلم" },
  { value: "COUNSELOR", label: "مشاور" },
  { value: "ADMIN", label: "مدیر" },
] as const

const schema = z.object({
  fullName: z.string().min(2, "نام باید حداقل ۲ کاراکتر باشد"),
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
  role: z.enum(["STUDENT", "TEACHER", "COUNSELOR", "ADMIN"], {
    message: "نقش را انتخاب کنید",
  }),
})

type FormValues = z.infer<typeof schema>

const roleToPath: Record<string, string> = {
  STUDENT: "/student",
  TEACHER: "/teacher",
  COUNSELOR: "/counselor",
  ADMIN: "/admin",
}

export function Register() {
  const [serverError, setServerError] = useState<string | null>(null)
  const navigate = useNavigate()
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values: FormValues) => {
    setServerError(null)
    try {
      const res = await api.auth.register(values)
      login(res.token, res.user as any)
      const primaryRole = res.user.roles[0]
      navigate(roleToPath[primaryRole] ?? "/student")
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "خطایی رخ داد")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-xl">ثبت‌نام در EduFlow</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fullName" className="text-sm font-medium">
                نام کامل
              </label>
              <input
                id="fullName"
                type="text"
                className="rounded-md border bg-background px-3 py-2 text-sm"
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-xs text-destructive">{errors.fullName.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                ایمیل
              </label>
              <input
                id="email"
                type="email"
                dir="ltr"
                className="rounded-md border bg-background px-3 py-2 text-sm"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                رمز عبور
              </label>
              <input
                id="password"
                type="password"
                dir="ltr"
                className="rounded-md border bg-background px-3 py-2 text-sm"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="role" className="text-sm font-medium">
                نقش
              </label>
              <select
                id="role"
                className="rounded-md border bg-background px-3 py-2 text-sm"
                defaultValue=""
                {...register("role")}
              >
                <option value="" disabled>
                  انتخاب کنید
                </option>
                {roleOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.role && (
                <p className="text-xs text-destructive">{errors.role.message}</p>
              )}
            </div>

            {serverError && (
              <p className="text-sm text-destructive">{serverError}</p>
            )}

            <Button type="submit" disabled={isSubmitting} className="mt-2">
              {isSubmitting ? "در حال ثبت‌نام..." : "ثبت‌نام"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            حساب داری؟{" "}
            <Link to="/login" className="text-primary underline">
              وارد شو
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}