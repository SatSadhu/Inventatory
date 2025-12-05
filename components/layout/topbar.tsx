"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Bell, User } from "lucide-react"
import { useTheme } from "next-themes"

export default function TopBar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      <div className="text-text-secondary text-sm">Sistema de Gestión de Inventario</div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-primary rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
        </button>

        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 hover:bg-primary rounded-lg transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-text-secondary" />
            ) : (
              <Moon className="w-5 h-5 text-text-secondary" />
            )}
          </button>
        )}

        <button className="p-2 hover:bg-primary rounded-lg transition-colors">
          <User className="w-5 h-5 text-text-secondary" />
        </button>
      </div>
    </header>
  )
}
