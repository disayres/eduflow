import { TrendingUp, Target, Calendar } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// داده‌ی فرضی — بعداً از API واقعی جایگزین می‌شود
const weeklyData = [
  { day: "شنبه", percent: 80 },
  { day: "یکشنبه", percent: 60 },
  { day: "دوشنبه", percent: 90 },
  { day: "سه‌شنبه", percent: 40 },
  { day: "چهارشنبه", percent: 70 },
  { day: "پنجشنبه", percent: 100 },
  { day: "جمعه", percent: 30 },
]

const subjectProgress = [
  { subject: "ریاضی", percent: 75 },
  { subject: "زیست‌شناسی", percent: 60 },
  { subject: "ادبیات", percent: 90 },
  { subject: "زبان انگلیسی", percent: 45 },
  { subject: "فیزیک", percent: 55 },
]

export function Progress() {
  const avgWeekly = Math.round(
    weeklyData.reduce((sum, d) => sum + d.percent, 0) / weeklyData.length
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">پیشرفت من</h2>
        <p className="text-muted-foreground">
          روند مطالعه‌ات رو اینجا دنبال کن
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              میانگین این هفته
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgWeekly}٪</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              بهترین روز
            </CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">پنجشنبه</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              درس قوی‌تر
            </CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ادبیات</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">روند هفتگی</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-40">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end rounded-md bg-muted">
                  <div
                    className="w-full rounded-md bg-primary transition-all"
                    style={{ height: `${d.percent}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">پیشرفت به تفکیک درس</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {subjectProgress.map((s) => (
            <div key={s.subject} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{s.subject}</span>
                <span className="text-muted-foreground">{s.percent}٪</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${s.percent}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}