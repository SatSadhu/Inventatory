"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Package, ShoppingCart, FileText, BarChart3, Zap, Users, Settings, Home } from "lucide-react"

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/dashboard/inventario", icon: Package, label: "Inventario" },
  { href: "/dashboard/ventas", icon: ShoppingCart, label: "Ventas" },
  { href: "/dashboard/facturas", icon: FileText, label: "Facturas" },
  { href: "/dashboard/reportes", icon: BarChart3, label: "Reportes" },
  { href: "/dashboard/ia", icon: Zap, label: "IA" },
  { href: "/dashboard/usuarios", icon: Users, label: "Usuarios" },
  { href: "/dashboard/configuracion", icon: Settings, label: "Configuración" },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-primary border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-accent">InvenSystem</h1>
        <p className="text-xs text-text-muted mt-1">Sistema de Gestión</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? "bg-accent text-white" : "text-text-secondary hover:bg-surface-alt"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={() => {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            localStorage.removeItem('isAuthenticated')
            window.location.href = '/'
          }}
          className="w-full px-4 py-2 bg-surface-alt hover:bg-primary text-text-primary rounded-lg text-sm font-medium transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>
    </aside>
  )
}
