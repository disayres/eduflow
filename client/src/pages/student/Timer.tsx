import { useEffect, useRef, useState } from "react"
import { Play, Pause, RotateCcw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// داده‌ی فرضی — بعداً از API واقعی (تسک‌های امروز) جایگزین می‌شود
const subjects = [
  "ریاضی",
  "زیست‌شناسی",
  "ادبیات",
  "زبان انگلیسی",
  "فیزیک",
]

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0")
  const seconds = (totalSeconds % 60).toString().padStart(2, "0")
  return `${minutes}:${seconds}`
}

export function Timer() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0])
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1)
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  const handleReset = () => {
    setIsRunning(false)
    setSeconds(0)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">تایمر مطالعه</h2>
        <p className="text-muted-foreground">
          روی درسی که می‌خوای مطالعه کنی تمرکز کن
        </p>
      </div>

      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-base">
            {selectedSubject}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="font-mono text-6xl font-bold tabular-nums" dir="ltr">
            {formatTime(seconds)}
          </div>

          <div className="flex gap-3">
            {!isRunning ? (
              <Button onClick={() => setIsRunning(true)} size="lg">
                <Play className="ms-2 h-4 w-4" />
                شروع
              </Button>
            ) : (
              <Button
                onClick={() => setIsRunning(false)}
                size="lg"
                variant="secondary"
              >
                <Pause className="ms-2 h-4 w-4" />
                توقف
              </Button>
            )}

            <Button onClick={handleReset} size="lg" variant="outline">
              <RotateCcw className="ms-2 h-4 w-4" />
              ریست
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {subjects.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => {
                  setSelectedSubject(subject)
                  handleReset()
                }}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  subject === selectedSubject
                    ? "border-primary bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}