"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

interface SaleItem {
  id: string
  producto: string
  cantidad: number
  precio: number
}

const PRODUCTS_DB = [
  { id: "1", name: "Laptop Dell XPS", precio: 1200 },
  { id: "2", name: 'Monitor LG 27"', precio: 399 },
  { id: "3", name: "Teclado Mecánico", precio: 149 },
  { id: "4", name: "Mouse Inalámbrico", precio: 59 },
  { id: "5", name: "Headset Gamer", precio: 129 },
]

export default function NuevaVentaPage() {
  const router = useRouter()
  const [cliente, setCliente] = useState("")
  const [items, setItems] = useState<SaleItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState("")

  const total = items.reduce((sum, item) => sum + item.cantidad * item.precio, 0)

  const handleAddItem = () => {
    if (!selectedProduct) return

    const product = PRODUCTS_DB.find((p) => p.id === selectedProduct)
    if (!product) return

    const newItem: SaleItem = {
      id: Date.now().toString(),
      producto: product.name,
      cantidad: 1,
      precio: product.precio,
    }

    setItems([...items, newItem])
    setSelectedProduct("")
  }

  const handleUpdateItem = (id: string, cantidad: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, cantidad } : item)))
  }

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleConfirm = () => {
    router.push("/dashboard/ventas")
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/ventas">
          <Button className="bg-surface-alt hover:bg-primary text-text-primary">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-text-primary">Nueva Venta</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          {/* Cliente */}
          <Card className="p-4 bg-surface border border-border">
            <Label htmlFor="cliente">Cliente (Opcional)</Label>
            <Input
              id="cliente"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Nombre del cliente"
              className="mt-1 bg-primary border-border"
            />
          </Card>

          {/* Agregar Productos */}
          <Card className="p-4 bg-surface border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Agregar Productos</h3>
            <div className="flex gap-2">
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="flex-1 px-3 py-2 bg-primary border border-border rounded-lg text-text-primary"
              >
                <option value="">Seleccionar producto...</option>
                {PRODUCTS_DB.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} - ${p.precio}
                  </option>
                ))}
              </select>
              <Button onClick={handleAddItem} className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Agregar
              </Button>
            </div>
          </Card>

          {/* Items */}
          <Card className="p-4 bg-surface border border-border">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Items de la Venta</h3>
            {items.length === 0 ? (
              <p className="text-text-muted text-center py-8">No hay items agregados</p>
            ) : (
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 bg-primary rounded-lg border border-border"
                  >
                    <div className="flex-1">
                      <p className="text-text-primary font-medium">{item.producto}</p>
                      <p className="text-text-muted text-sm">${item.precio} c/u</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.cantidad}
                        onChange={(e) => handleUpdateItem(item.id, Number.parseInt(e.target.value) || 1)}
                        className="w-16 bg-surface border-border text-center"
                      />
                      <p className="text-text-primary font-semibold w-20 text-right">${item.cantidad * item.precio}</p>
                      <Button
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        className="bg-error hover:bg-error/80 text-white"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar - Resumen */}
        <div>
          <Card className="p-4 bg-surface border border-border sticky top-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Resumen</h3>

            <div className="space-y-2 mb-4 pb-4 border-b border-border">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>IVA (19%):</span>
                <span>${(total * 0.19).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <span className="text-text-primary font-semibold">Total:</span>
              <span className="text-2xl font-bold text-accent">${(total * 1.19).toFixed(2)}</span>
            </div>

            <Button onClick={handleConfirm} disabled={items.length === 0} className="w-full btn-primary">
              Confirmar Venta
            </Button>

            <Button className="w-full btn-secondary mt-2">Ver Factura</Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
