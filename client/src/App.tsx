import { RouterProvider } from "react-router"
import { Providers } from "@/app/providers"
import { AuthProvider } from "@/app/AuthContext"
import { router } from "@/app/router"

function App() {
  return (
    <Providers>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </Providers>
  )
}

export default App