"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Zap, AlertTriangle } from "lucide-react"

export default function IAPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Panel de IA</h1>

      <Tabs defaultValue="predicciones" className="space-y-6">
        <TabsList className="bg-surface border border-border">
          <TabsTrigger value="predicciones">Predicciones</TabsTrigger>
          <TabsTrigger value="alertas">Alertas Inteligentes</TabsTrigger>
          <TabsTrigger value="chat">Chat IA</TabsTrigger>
        </TabsList>

        {/* Predicciones */}
        <TabsContent value="predicciones">
          <PredictionsTab />
        </TabsContent>

        {/* Alertas */}
        <TabsContent value="alertas">
          <AlertsTab />
        </TabsContent>

        {/* Chat */}
        <TabsContent value="chat">
          <ChatTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function PredictionsTab() {
  const [predictions] = useState([
    { producto: "Laptop Dell XPS", demandaPronosticada: 25, confianza: 92 },
    { producto: 'Monitor LG 27"', demandaPronosticada: 12, confianza: 85 },
    { producto: "Teclado Mecánico", demandaPronosticada: 45, confianza: 78 },
    { producto: "Mouse Inalámbrico", demandaPronosticada: 8, confianza: 88 },
  ])

  return (
    <div className="space-y-4">
      <Card className="p-4 bg-surface border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Pronóstico de Demanda</h3>
        <Button className="btn-primary mb-4">
          <Zap className="w-4 h-4 mr-2" />
          Ejecutar Predicción
        </Button>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-text-muted font-semibold">Producto</th>
                <th className="text-right py-3 px-4 text-text-muted font-semibold">Demanda Pronosticada</th>
                <th className="text-right py-3 px-4 text-text-muted font-semibold">Confianza</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((pred, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-primary/50">
                  <td className="py-3 px-4 text-text-primary">{pred.producto}</td>
                  <td className="py-3 px-4 text-right font-semibold text-accent">
                    {pred.demandaPronosticada} unidades
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        pred.confianza >= 90
                          ? "bg-success/20 text-success"
                          : pred.confianza >= 80
                            ? "bg-info/20 text-info"
                            : "bg-warning/20 text-warning"
                      }`}
                    >
                      {pred.confianza}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function AlertsTab() {
  const [alerts] = useState([
    {
      id: 1,
      tipo: "ruptura",
      mensaje: "Posible ruptura de stock: Mouse en 2 días",
      producto: "Mouse Inalámbrico",
      probabilidad: 95,
    },
    {
      id: 2,
      tipo: "baja_rotacion",
      mensaje: "Baja rotación detectada: Headset",
      producto: "Headset Gamer",
      probabilidad: 78,
    },
    {
      id: 3,
      tipo: "estacionalidad",
      mensaje: "Pico de demanda esperado en Laptops",
      producto: "Laptop Dell XPS",
      probabilidad: 88,
    },
  ])

  return (
    <Card className="p-4 bg-surface border border-border">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Alertas Inteligentes</h3>
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className="p-4 rounded-lg border border-border bg-primary">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-5 h-5 mt-1 ${
                  alert.tipo === "ruptura"
                    ? "text-error"
                    : alert.tipo === "baja_rotacion"
                      ? "text-warning"
                      : "text-info"
                }`}
              />
              <div className="flex-1">
                <p className="font-semibold text-text-primary">{alert.mensaje}</p>
                <p className="text-sm text-text-muted mt-1">Producto: {alert.producto}</p>
                <p className="text-sm text-text-secondary mt-1">Probabilidad: {alert.probabilidad}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function ChatTab() {
  const [messages, setMessages] = useState([
    { role: "bot", content: "¿Hola! ¿En qué puedo ayudarte con la gestión del inventario?" },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { role: "user", content: input }])

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content:
            "He procesado tu pregunta. Basándome en el análisis actual, te recomiendo revisar el inventario de productos con baja rotación.",
        },
      ])
    }, 500)

    setInput("")
  }

  return (
    <Card className="p-4 bg-surface border border-border max-w-2xl">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Chat IA</h3>

      <div className="space-y-3 mb-4 h-96 overflow-y-auto p-4 bg-primary rounded-lg border border-border">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.role === "user" ? "bg-accent text-white" : "bg-surface-alt text-text-primary"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Escribe tu pregunta..."
          className="flex-1 px-4 py-2 bg-primary border border-border rounded-lg text-text-primary placeholder-text-muted"
        />
        <Button onClick={handleSend} className="btn-primary">
          Enviar
        </Button>
      </div>
    </Card>
  )
}
