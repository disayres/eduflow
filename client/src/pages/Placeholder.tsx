import { useLocation } from "react-router"

export function Placeholder() {
  const location = useLocation()

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
      <p className="text-lg font-medium text-muted-foreground">
        این صفحه هنوز ساخته نشده
      </p>
      <p className="text-sm text-muted-foreground/70" dir="ltr">
        {location.pathname}
      </p>
    </div>
  )
}