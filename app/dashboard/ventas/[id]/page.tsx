"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Download, Printer } from "lucide-react"

export default function VentaDetailPage({ params }: { params: { id: string } }) {
  const sale = {
    numero: "VNT-001",
    fecha: "2025-12-05",
    cliente: "Cliente ABC",
    items: [
      { producto: "Laptop Dell XPS", cantidad: 1, precio: 1200, total: 1200 },
      { producto: "Mouse Inalámbrico", cantidad: 2, precio: 59, total: 118 },
      { producto: "Teclado Mecánico", cantidad: 1, precio: 149, total: 149 },
    ],
    subtotal: 1467,
    iva: 278.73,
    total: 1745.73,
  }

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/ventas">
          <Button className="bg-surface-alt hover:bg-primary text-text-primary">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-text-primary">Venta {sale.numero}</h1>
      </div>

      <Card className="p-6 bg-surface border border-border">
        <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-border">
          <div>
            <p className="text-text-muted text-sm">Número de Venta</p>
            <p className="text-xl font-bold text-accent">{sale.numero}</p>
          </div>
          <div>
            <p className="text-text-muted text-sm">Fecha</p>
            <p className="text-xl font-bold text-text-primary">{sale.fecha}</p>
          </div>
          <div>
            <p className="text-text-muted text-sm">Cliente</p>
            <p className="text-lg text-text-primary">{sale.cliente}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-text-primary mb-4">Items</h3>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-text-muted font-semibold">Producto</th>
                <th className="text-center py-2 px-3 text-text-muted font-semibold">Cantidad</th>
                <th className="text-right py-2 px-3 text-text-muted font-semibold">Precio</th>
                <th className="text-right py-2 px-3 text-text-muted font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {sale.items.map((item, idx) => (
                <tr key={idx} className="border-b border-border">
                  <td className="py-3 px-3 text-text-primary">{item.producto}</td>
                  <td className="py-3 px-3 text-center text-text-secondary">{item.cantidad}</td>
                  <td className="py-3 px-3 text-right text-text-secondary">${item.precio}</td>
                  <td className="py-3 px-3 text-right font-semibold text-text-primary">${item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mb-6">
          <div className="w-full max-w-xs space-y-2 p-4 bg-primary rounded-lg border border-border">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal:</span>
              <span>${sale.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>IVA (19%):</span>
              <span>${sale.iva.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-primary font-bold border-t border-border pt-2 mt-2">
              <span>Total:</span>
              <span className="text-lg">${sale.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Link href={`/dashboard/facturas/${params.id}`} className="flex-1">
            <Button className="w-full btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Ver Factura
            </Button>
          </Link>
          <Button className="flex-1 btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Imprimir
          </Button>
        </div>
      </Card>
    </div>
  )
}
