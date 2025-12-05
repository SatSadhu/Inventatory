"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Eye } from "lucide-react"
import { ventasApi } from "@/lib/api"
import { toast } from "sonner"

export default function VentasPage() {
  const [sales, setSales] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSales()
  }, [])

  const loadSales = async () => {
    try {
      setLoading(true)
      const data = await ventasApi.getAll()
      setSales(data)
    } catch (error: any) {
      toast.error("Error al cargar ventas")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <p className="text-text-muted">Cargando ventas...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-text-primary">Ventas</h1>
        <Link href="/dashboard/ventas/nueva">
          <Button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nueva Venta
          </Button>
        </Link>
      </div>

      <Card className="p-4 bg-surface border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Número</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Fecha</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Cliente</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Items</th>
              <th className="text-right py-3 px-4 text-text-muted font-semibold">Total</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} className="border-b border-border hover:bg-primary/50">
                <td className="py-3 px-4 font-semibold text-accent">{sale.numero}</td>
                <td className="py-3 px-4 text-text-secondary">
                  {new Date(sale.fecha).toLocaleDateString('es-ES')}
                </td>
                <td className="py-3 px-4 text-text-primary">{sale.cliente}</td>
                <td className="py-3 px-4 text-center text-text-secondary">{sale.items?.length || 0}</td>
                <td className="py-3 px-4 text-right font-bold text-text-primary">${parseFloat(sale.total).toFixed(2)}</td>
                <td className="py-3 px-4 text-center">
                  <Link href={`/dashboard/ventas/${sale.id}`}>
                    <Button size="sm" className="bg-accent hover:bg-accent-hover text-white">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
