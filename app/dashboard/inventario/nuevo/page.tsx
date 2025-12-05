"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NuevoProductoPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nombre: "",
    sku: "",
    precioCompra: "",
    precioVenta: "",
    categoria: "",
    stock: "",
    stockMinimo: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Submit logic here
    router.push("/dashboard/inventario")
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/inventario">
          <Button className="bg-surface-alt hover:bg-primary text-text-primary">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-text-primary">Nuevo Producto</h1>
      </div>

      <Card className="p-6 bg-surface border border-border">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="nombre">Nombre del Producto</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: Laptop Dell XPS"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="Ej: SKU-001"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="precioCompra">Precio de Compra ($)</Label>
              <Input
                id="precioCompra"
                name="precioCompra"
                type="number"
                value={formData.precioCompra}
                onChange={handleChange}
                placeholder="800"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="precioVenta">Precio de Venta ($)</Label>
              <Input
                id="precioVenta"
                name="precioVenta"
                type="number"
                value={formData.precioVenta}
                onChange={handleChange}
                placeholder="1200"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="categoria">Categoría</Label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 bg-primary border border-border rounded-lg text-text-primary"
                required
              >
                <option value="">Seleccionar categoría</option>
                <option value="Electrónica">Electrónica</option>
                <option value="Accesorios">Accesorios</option>
                <option value="Audio">Audio</option>
              </select>
            </div>

            <div>
              <Label htmlFor="stock">Stock Inicial</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="15"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>

            <div>
              <Label htmlFor="stockMinimo">Stock Mínimo</Label>
              <Input
                id="stockMinimo"
                name="stockMinimo"
                type="number"
                value={formData.stockMinimo}
                onChange={handleChange}
                placeholder="5"
                className="mt-1 bg-primary border-border"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="btn-primary flex-1">
              Crear Producto
            </Button>
            <Link href="/dashboard/inventario" className="flex-1">
              <Button type="button" className="btn-secondary w-full">
                Cancelar
              </Button>
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}
