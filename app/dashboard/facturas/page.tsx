"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Eye, Download } from "lucide-react"
import { facturasApi } from "@/lib/api"
import { toast } from "sonner"

export default function FacturasPage() {
  const [invoices, setInvoices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInvoices()
  }, [])

  const loadInvoices = async () => {
    try {
      setLoading(true)
      const data = await facturasApi.getAll()
      setInvoices(data)
    } catch (error: any) {
      toast.error("Error al cargar facturas")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <p className="text-text-muted">Cargando facturas...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Facturas</h1>

      <Card className="p-4 bg-surface border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Número</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Fecha</th>
              <th className="text-left py-3 px-4 text-text-muted font-semibold">Cliente</th>
              <th className="text-right py-3 px-4 text-text-muted font-semibold">Total</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Estado</th>
              <th className="text-center py-3 px-4 text-text-muted font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-border hover:bg-primary/50">
                <td className="py-3 px-4 font-semibold text-accent">{invoice.numero}</td>
                <td className="py-3 px-4 text-text-secondary">
                  {new Date(invoice.fecha).toLocaleDateString('es-ES')}
                </td>
                <td className="py-3 px-4 text-text-primary">{invoice.cliente}</td>
                <td className="py-3 px-4 text-right font-bold text-text-primary">${parseFloat(invoice.total).toFixed(2)}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      invoice.estado === "pagada" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                    }`}
                  >
                    {invoice.estado.charAt(0).toUpperCase() + invoice.estado.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-2">
                    <Link href={`/dashboard/facturas/${invoice.id}`}>
                      <Button size="sm" className="bg-accent hover:bg-accent-hover text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    {invoice.pdfPath && (
                      <Button
                        size="sm"
                        className="bg-surface-alt hover:bg-primary text-text-primary"
                        onClick={() => window.open(invoice.pdfPath, '_blank')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    )}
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
