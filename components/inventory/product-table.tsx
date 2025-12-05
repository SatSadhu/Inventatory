"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, AlertCircle } from "lucide-react"

export default function ProductTable({ products }: { products: any[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-text-muted font-semibold">Producto</th>
            <th className="text-left py-3 px-4 text-text-muted font-semibold">SKU</th>
            <th className="text-right py-3 px-4 text-text-muted font-semibold">Precio Compra</th>
            <th className="text-right py-3 px-4 text-text-muted font-semibold">Precio Venta</th>
            <th className="text-right py-3 px-4 text-text-muted font-semibold">Stock</th>
            <th className="text-center py-3 px-4 text-text-muted font-semibold">Mínimo</th>
            <th className="text-center py-3 px-4 text-text-muted font-semibold">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-border hover:bg-primary/50 transition-colors">
              <td className="py-3 px-4 text-text-primary">{product.nombre}</td>
              <td className="py-3 px-4 text-text-secondary">{product.sku}</td>
              <td className="py-3 px-4 text-right text-text-secondary">${product.precioCompra}</td>
              <td className="py-3 px-4 text-right text-text-secondary">${product.precioVenta}</td>
              <td
                className={`py-3 px-4 text-right font-semibold ${
                  product.stock <= product.stockMinimo ? "text-error" : "text-success"
                }`}
              >
                {product.stock}
                {product.stock <= product.stockMinimo && <AlertCircle className="w-4 h-4 inline ml-2" />}
              </td>
              <td className="py-3 px-4 text-center text-text-secondary">{product.stockMinimo}</td>
              <td className="py-3 px-4">
                <div className="flex justify-center gap-2">
                  <Link href={`/dashboard/inventario/${product.id}`}>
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
    </div>
  )
}
