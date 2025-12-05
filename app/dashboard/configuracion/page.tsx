"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings } from "lucide-react"

export default function ConfiguracionPage() {
  const [userData, setUserData] = useState({
    nombre: "Admin User",
    email: "admin@inventory.com",
    empresa: "InvenSystem SA",
  })

  const [preferences, setPreferences] = useState({
    notificaciones: true,
    emailReportes: false,
  })

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePreferenceChange = (key: string) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key as keyof typeof preferences],
    })
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary flex items-center gap-2">
          <Settings className="w-8 h-8" />
          Configuración
        </h1>
      </div>

      <Tabs defaultValue="perfil" className="space-y-6">
        <TabsList className="bg-surface border border-border">
          <TabsTrigger value="perfil">Perfil</TabsTrigger>
          <TabsTrigger value="preferencias">Preferencias</TabsTrigger>
          <TabsTrigger value="empresa">Empresa</TabsTrigger>
        </TabsList>

        {/* Perfil */}
        <TabsContent value="perfil">
          <Card className="p-6 bg-surface border border-border max-w-2xl">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Información de Perfil</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="nombre">Nombre Completo</Label>
                <Input
                  id="nombre"
                  name="nombre"
                  value={userData.nombre}
                  onChange={handleUserChange}
                  className="mt-1 bg-primary border-border"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={userData.email}
                  onChange={handleUserChange}
                  className="mt-1 bg-primary border-border"
                />
              </div>

              <Button className="btn-primary mt-4">Guardar Cambios</Button>
            </div>
          </Card>
        </TabsContent>

        {/* Preferencias */}
        <TabsContent value="preferencias">
          <Card className="p-6 bg-surface border border-border max-w-2xl">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Preferencias</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-primary rounded-lg border border-border">
                <div>
                  <p className="text-text-primary font-medium">Notificaciones</p>
                  <p className="text-text-muted text-sm">Recibir alertas en tiempo real</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.notificaciones}
                  onChange={() => handlePreferenceChange("notificaciones")}
                  className="w-5 h-5"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-primary rounded-lg border border-border">
                <div>
                  <p className="text-text-primary font-medium">Reportes por Email</p>
                  <p className="text-text-muted text-sm">Recibir reportes diarios</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.emailReportes}
                  onChange={() => handlePreferenceChange("emailReportes")}
                  className="w-5 h-5"
                />
              </div>

              <Button className="btn-primary mt-4">Guardar Preferencias</Button>
            </div>
          </Card>
        </TabsContent>

        {/* Empresa */}
        <TabsContent value="empresa">
          <Card className="p-6 bg-surface border border-border max-w-2xl">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Información de la Empresa</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="empresa">Nombre de la Empresa</Label>
                <Input
                  id="empresa"
                  name="empresa"
                  value={userData.empresa}
                  onChange={handleUserChange}
                  className="mt-1 bg-primary border-border"
                />
              </div>

              <div>
                <Label htmlFor="rfc">RFC</Label>
                <Input id="rfc" placeholder="IVS-123456789" className="mt-1 bg-primary border-border" />
              </div>

              <Button className="btn-primary mt-4">Guardar Información</Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
