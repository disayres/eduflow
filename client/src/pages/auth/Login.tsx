import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useNavigate, Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/lib/api"
import { useAuth } from "@/app/AuthContext"

const schema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
})

type FormValues = z.infer<typeof schema>

const roleToPath: Record<string, string> = {
  STUDENT: "/student",
  TEACHER: "/teacher",
  COUNSELOR: "/counselor",
  ADMIN: "/admin",
}

export function Login() {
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
      const res = await api.auth.login(values)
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
          <CardTitle className="text-center text-xl">ورود به EduFlow</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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

            {serverError && (
              <p className="text-sm text-destructive">{serverError}</p>
            )}

            <Button type="submit" disabled={isSubmitting} className="mt-2">
              {isSubmitting ? "در حال ورود..." : "ورود"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            حساب نداری؟{" "}
            <Link to="/register" className="text-primary underline">
              ثبت‌نام کن
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}