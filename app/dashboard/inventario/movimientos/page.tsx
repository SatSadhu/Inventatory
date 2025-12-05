"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

const INITIAL_MOVEMENTS = [
  {
    id: 1,
    producto: "Laptop Dell XPS",
    tipo: "entrada",
    cantidad: 10,
    fecha: "2025-12-05",
    usuario: "admin@inventory.com",
  },
  {
    id: 2,
    producto: "Mouse Inalámbrico",
    tipo: "salida",
    cantidad: 5,
    fecha: "2025-12-05",
    usuario: "vendedor@inventory.com",
  },
  {
    id: 3,
    producto: "Teclado Mecánico",
    tipo: "ajuste",
    cantidad: -2,
    fecha: "2025-12-04",
    usuario: "admin@inventory.com",
  },
]

export default function MovimientosPage() {
  const [movements] = useState(INITIAL_MOVEMENTS)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    producto: "",
    tipo: "entrada",
    cantidad: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowModal(false)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-text-primary">Movimientos de Stock</h1>
        <Button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nuevo Movimiento
        </Button>
      </div>

      <Card className="p-4 bg-surface border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Producto</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Tipo</th>
              <th className="text-right py-3 px-4 text-text-muted font-semibold">Cantidad</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Fecha</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Usuario</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((movement) => (
              <tr key={movement.id} className="border-b border-border hover:bg-primary/50">
                <td className="py-3 px-4 text-text-primary">{movement.producto}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      movement.tipo === "entrada"
                        ? "bg-success/20 text-success"
                        : movement.tipo === "salida"
                          ? "bg-error/20 text-error"
                          : "bg-warning/20 text-warning"
                    }`}
                  >
                    {movement.tipo.charAt(0).toUpperCase() + movement.tipo.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-right text-text-secondary">{movement.cantidad}</td>
                <td className="py-3 px-4 text-text-secondary">{movement.fecha}</td>
                <td className="py-3 px-4 text-text-secondary">{movement.usuario}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <Card className="p-6 bg-surface border border-border max-w-md w-full">
            <h2 className="text-xl font-bold text-text-primary mb-4">Nuevo Movimiento</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="producto">Producto</Label>
                <select
                  id="producto"
                  value={formData.producto}
                  onChange={(e) => setFormData({ ...formData, producto: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-primary border border-border rounded-lg text-text-primary"
                  required
                >
                  <option value="">Seleccionar producto</option>
                  <option value="Laptop Dell XPS">Laptop Dell XPS</option>
                  <option value="Monitor LG 27">Monitor LG 27"</option>
                  <option value="Teclado Mecánico">Teclado Mecánico</option>
                </select>
              </div>

              <div>
                <Label htmlFor="tipo">Tipo de Movimiento</Label>
                <select
                  id="tipo"
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-primary border border-border rounded-lg text-text-primary"
                >
                  <option value="entrada">Entrada</option>
                  <option value="salida">Salida</option>
                  <option value="ajuste">Ajuste</option>
                </select>
              </div>

              <div>
                <Label htmlFor="cantidad">Cantidad</Label>
                <Input
                  id="cantidad"
                  type="number"
                  value={formData.cantidad}
                  onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                  placeholder="5"
                  className="mt-1 bg-primary border-border"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="btn-primary flex-1">
                  Registrar
                </Button>
                <Button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                  Cancelar
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}
