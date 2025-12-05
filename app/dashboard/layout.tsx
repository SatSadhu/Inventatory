"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/layout/sidebar"
import TopBar from "@/components/layout/topbar"
import { api } from "@/lib/api"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token")
      const auth = localStorage.getItem("isAuthenticated")
      
      if (!auth || !token) {
        router.push("/")
        return
      }

      // Configurar token en el cliente API
      api.setToken(token)

      // Verificar token válido
      try {
        await api.get("/auth/profile")
        setIsAuthenticated(true)
      } catch (error) {
        // Token inválido, limpiar y redirigir
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        localStorage.removeItem("isAuthenticated")
        router.push("/")
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <p className="text-text-muted">Verificando autenticación...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
