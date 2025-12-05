"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Calendar } from "lucide-react"

const salesData = [
  { fecha: "1 Dec", ventas: 2200 },
  { fecha: "2 Dec", ventas: 2900 },
  { fecha: "3 Dec", ventas: 1300 },
  { fecha: "4 Dec", ventas: 3200 },
  { fecha: "5 Dec", ventas: 2780 },
]

const productPerformance = [
  { name: "Laptop Dell", ventas: 8900 },
  { name: "Monitor LG", ventas: 5600 },
  { name: "Teclado", ventas: 12300 },
  { name: "Mouse", ventas: 3800 },
  { name: "Headset", ventas: 4200 },
]

const categoryData = [
  { name: "Electrónica", value: 14500 },
  { name: "Accesorios", value: 16100 },
  { name: "Audio", value: 4200 },
]

const COLORS = ["#3b82f6", "#10b981", "#f59e0b"]

export default function ReportesPage() {
  const [dateFrom, setDateFrom] = useState("2025-12-01")
  const [dateTo, setDateTo] = useState("2025-12-05")

  const kpis = [
    { label: "Ventas del Período", value: "$12,680", change: "+15%" },
    { label: "Ticket Promedio", value: "$485", change: "+8%" },
    { label: "Productos Vendidos", value: "487", change: "+12%" },
    { label: "Margen Bruto", value: "38.5%", change: "+2.1%" },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-4">Reportes</h1>

        <Card className="p-4 bg-surface border border-border">
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <label className="text-sm text-text-muted">Desde</label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="mt-1 bg-primary border-border"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm text-text-muted">Hasta</label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="mt-1 bg-primary border-border"
              />
            </div>
            <Button className="btn-primary">
              <Calendar className="w-4 h-4 mr-2" />
              Actualizar
            </Button>
          </div>
        </Card>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <Card key={idx} className="p-4 bg-surface border border-border">
            <p className="text-text-muted text-sm">{kpi.label}</p>
            <p className="text-2xl font-bold text-text-primary mt-1">{kpi.value}</p>
            <p className="text-xs text-accent mt-2">{kpi.change}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Ventas Diarias</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="fecha" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Line type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Desempeño de Productos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Bar dataKey="ventas" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Ventas por Categoría</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4 bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Análisis Mensual</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Ventas Totales</span>
              <span className="text-xl font-bold text-text-primary">$45,800</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Número de Transacciones</span>
              <span className="text-xl font-bold text-text-primary">94</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Cliente Promedio</span>
              <span className="text-xl font-bold text-text-primary">$487</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Margen Bruto Total</span>
              <span className="text-xl font-bold text-accent">$17,658</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
