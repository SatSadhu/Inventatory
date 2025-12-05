"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import LoginForm from "@/components/auth/login-form"
import { authApi, api } from "@/lib/api"
import { toast } from "sonner"

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await authApi.login(email, password)
      api.setToken(response.access_token)
      localStorage.setItem("user", JSON.stringify(response.usuario))
      localStorage.setItem("isAuthenticated", "true")
      toast.success("Inicio de sesión exitoso")
      router.push("/dashboard")
    } catch (error: any) {
      toast.error(error.message || "Error al iniciar sesión")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-accent mb-2">InvenSystem</h1>
          <p className="text-text-secondary">Gestión Inteligente de Inventario</p>
        </div>
        <LoginForm onLogin={handleLogin} isLoading={isLoading} />
      </div>
    </div>
  )
}
