"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, AlertTriangle, Package, DollarSign } from "lucide-react"
import { reportesApi, iaApi } from "@/lib/api"
import { toast } from "sonner"

export default function DashboardPage() {
  const [kpis, setKpis] = useState({
    ventasHoy: 0,
    ventasMes: 0,
    ticketPromedio: 0,
    stockTotal: 0,
  })
  const [salesData, setSalesData] = useState<any[]>([])
  const [productData, setProductData] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [kpisData, ventasData, productosData, alertasData] = await Promise.all([
        reportesApi.getKPIs(),
        reportesApi.getVentasPorFecha(
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          new Date().toISOString().split('T')[0]
        ),
        reportesApi.getProductosMasVendidos(undefined, undefined, 5),
        iaApi.getAlertas(),
      ])

      setKpis({
        ventasHoy: kpisData.ventasHoy || 0,
        ventasMes: kpisData.ventasMes || 0,
        ticketPromedio: kpisData.ticketPromedio || 0,
        stockTotal: kpisData.stockTotal || 0,
      })

      // Formatear datos de ventas para el gráfico
      const formattedSales = ventasData.map((item: any) => ({
        day: new Date(item.fecha).toLocaleDateString('es-ES', { weekday: 'short' }),
        ventas: parseFloat(item.total) || 0,
        objetivo: kpisData.ticketPromedio * (parseFloat(item.cantidad) || 0),
      }))
      setSalesData(formattedSales)

      // Formatear datos de productos
      const formattedProducts = productosData.map((item: any) => ({
        name: item.nombre,
        ventas: parseFloat(item.cantidadVendida) || 0,
      }))
      setProductData(formattedProducts)

      // Formatear alertas
      setAlerts(alertasData.alertas || [])
    } catch (error: any) {
      toast.error("Error al cargar datos del dashboard")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const kpiCards = [
    { label: "Ventas Hoy", value: `$${kpis.ventasHoy.toLocaleString()}`, change: "", icon: DollarSign },
    { label: "Ventas Mes", value: `$${kpis.ventasMes.toLocaleString()}`, change: "", icon: TrendingUp },
    { label: "Ticket Promedio", value: `$${kpis.ticketPromedio.toFixed(2)}`, change: "", icon: DollarSign },
    { label: "Stock Total", value: `${kpis.stockTotal.toLocaleString()} unidades`, change: "", icon: Package },
  ]

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <p className="text-text-muted">Cargando dashboard...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, idx) => (
          <Card key={idx} className="p-4 bg-surface border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-muted text-sm">{kpi.label}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{kpi.value}</p>
                {kpi.change && <p className="text-xs text-accent mt-2">{kpi.change}</p>}
              </div>
              <kpi.icon className="w-8 h-8 text-accent opacity-50" />
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Ventas Últimos 7 Días</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="day" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
              />
              <Legend />
              <Line type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="objetivo" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Productos Más Vendidos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
              />
              <Bar dataKey="ventas" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alerts */}
      <Card className="p-4 bg-surface border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Alertas IA
        </h3>
        <div className="space-y-3">
          {alerts.length > 0 ? (
            alerts.map((alert: any, idx: number) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border flex items-start gap-3 ${
                  alert.tipo === "critical"
                    ? "bg-error/10 border-error/30"
                    : alert.tipo === "warning"
                      ? "bg-warning/10 border-warning/30"
                      : "bg-info/10 border-info/30"
                }`}
              >
                <div
                  className={`w-2 h-2 mt-2 rounded-full ${
                    alert.tipo === "critical" ? "bg-error" : alert.tipo === "warning" ? "bg-warning" : "bg-info"
                  }`}
                />
                <div>
                  <p className="text-text-primary text-sm font-medium">{alert.mensaje || alert.message}</p>
                  <p className="text-text-muted text-xs mt-1">{alert.fecha || alert.date}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-text-muted text-sm">No hay alertas en este momento</p>
          )}
        </div>
      </Card>
    </div>
  )
}
