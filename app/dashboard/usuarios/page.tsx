"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Edit, Trash2 } from "lucide-react"

const USERS = [
  { id: 1, nombre: "Admin User", email: "admin@inventory.com", rol: "admin", estado: "activo" },
  { id: 2, nombre: "Gerente Ventas", email: "gerente@inventory.com", rol: "manager", estado: "activo" },
  { id: 3, nombre: "Empleado 1", email: "empleado1@inventory.com", rol: "employee", estado: "activo" },
  { id: 4, nombre: "Auditor", email: "auditor@inventory.com", rol: "auditor", estado: "inactivo" },
]

export default function UsuariosPage() {
  const [users] = useState(USERS)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-text-primary">Usuarios</h1>
        <Link href="/dashboard/usuarios/nuevo">
          <Button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Usuario
          </Button>
        </Link>
      </div>

      <Card className="p-4 bg-surface border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Nombre</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Email</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Rol</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Estado</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-border hover:bg-primary/50">
                <td className="py-3 px-4 text-text-primary font-medium">{user.nombre}</td>
                <td className="py-3 px-4 text-text-secondary">{user.email}</td>
                <td className="py-3 px-4 text-center">
                  <span className="px-2 py-1 rounded text-xs font-semibold bg-accent/20 text-accent">
                    {user.rol.charAt(0).toUpperCase() + user.rol.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      user.estado === "activo" ? "bg-success/20 text-success" : "bg-error/20 text-error"
                    }`}
                  >
                    {user.estado.charAt(0).toUpperCase() + user.estado.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-2">
                    <Link href={`/dashboard/usuarios/${user.id}`}>
                      <Button size="sm" className="bg-accent hover:bg-accent-hover text-white">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button size="sm" className="bg-error hover:bg-error/80 text-white">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
