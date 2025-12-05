"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import ProductTable from "@/components/inventory/product-table"
import { Plus, Search } from "lucide-react"
import { productosApi } from "@/lib/api"
import { toast } from "sonner"

export default function InventarioPage() {
  const [search, setSearch] = useState("")
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await productosApi.getAll()
      setProducts(data)
    } catch (error: any) {
      toast.error("Error al cargar productos")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(
    (p) => p.nombre.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()),
  )

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <p className="text-text-muted">Cargando productos...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-text-primary">Inventario</h1>
        <Link href="/dashboard/inventario/nuevo">
          <Button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Producto
          </Button>
        </Link>
      </div>

      <Card className="p-4 bg-surface border border-border">
        <div className="flex items-center gap-3 mb-4">
          <Search className="w-5 h-5 text-text-muted" />
          <Input
            placeholder="Buscar por nombre o SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-primary border-border"
          />
        </div>

        <ProductTable products={filteredProducts.map(p => ({
          ...p,
          stock: p.stockActual,
        }))} />
      </Card>
    </div>
  )
}
