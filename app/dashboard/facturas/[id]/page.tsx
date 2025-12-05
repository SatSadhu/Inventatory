"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Download, Printer } from "lucide-react"

export default function InvoicePage({ params }: { params: { id: string } }) {
  const invoice = {
    numero: "FAC-001",
    fecha: "2025-12-05",
    cliente: "Cliente ABC",
    empresa: "InvenSystem SA",
    empresaRFC: "IVS-123456789",
    items: [
      { descripcion: "Laptop Dell XPS", cantidad: 1, precio: 1200, total: 1200 },
      { descripcion: "Mouse Inalámbrico", cantidad: 2, precio: 59, total: 118 },
      { descripcion: "Teclado Mecánico", cantidad: 1, precio: 149, total: 149 },
    ],
    subtotal: 1467,
    iva: 278.73,
    total: 1745.73,
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/facturas">
          <Button className="bg-surface-alt hover:bg-primary text-text-primary">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-text-primary">Factura {invoice.numero}</h1>
      </div>

      <Card className="p-8 bg-surface border border-border">
        {/* Header */}
        <div className="flex justify-between mb-8 pb-8 border-b border-border">
          <div>
            <h2 className="text-2xl font-bold text-accent mb-2">{invoice.empresa}</h2>
            <p className="text-text-muted text-sm">RFC: {invoice.empresaRFC}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-accent">FACTURA</p>
            <p className="text-lg font-semibold text-text-primary">{invoice.numero}</p>
            <p className="text-text-muted text-sm mt-1">Fecha: {invoice.fecha}</p>
          </div>
        </div>

        {/* Cliente */}
        <div className="mb-8 pb-8 border-b border-border">
          <p className="text-text-muted text-sm mb-1">Cliente:</p>
          <p className="text-lg font-semibold text-text-primary">{invoice.cliente}</p>
        </div>

        {/* Items */}
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary border-y border-border">
                <th className="text-left py-3 px-4 text-text-muted font-semibold">Descripción</th>
                <th className="text-center py-3 px-4 text-text-muted font-semibold">Cantidad</th>
                <th className="text-right py-3 px-4 text-text-muted font-semibold">Precio Unitario</th>
                <th className="text-right py-3 px-4 text-text-muted font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => (
                <tr key={idx} className="border-b border-border">
                  <td className="py-3 px-4 text-text-primary">{item.descripcion}</td>
                  <td className="py-3 px-4 text-center text-text-secondary">{item.cantidad}</td>
                  <td className="py-3 px-4 text-right text-text-secondary">${item.precio.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-text-primary">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-full max-w-xs space-y-2 p-4 bg-primary rounded-lg border border-border">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal:</span>
              <span>${invoice.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>IVA (19%):</span>
              <span>${invoice.iva.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-text-primary font-bold border-t border-border pt-2 mt-2">
              <span>Total:</span>
              <span className="text-lg">${invoice.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="py-4 border-t border-border text-center">
          <p className="text-text-muted text-xs">Documento generado por InvenSystem</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <Button className="flex-1 btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Descargar PDF
          </Button>
          <Button className="flex-1 btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Imprimir
          </Button>
        </div>
      </Card>
    </div>
  )
}
