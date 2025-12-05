from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os

app = FastAPI(title="AI Service - Inventory System", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class ForecastRequest(BaseModel):
    producto_id: str
    dias: int = 30

class ChatRequest(BaseModel):
    mensaje: str
    contexto: Optional[Dict[str, Any]] = None

class Alerta(BaseModel):
    tipo: str  # "warning", "critical", "info"
    mensaje: str
    fecha: str
    producto_id: Optional[str] = None

# Simulación de datos históricos (en producción vendría de la BD)
def get_historical_sales(producto_id: str) -> pd.DataFrame:
    """Simula datos históricos de ventas para un producto"""
    dates = pd.date_range(end=datetime.now(), periods=90, freq='D')
    # Simulación de ventas con tendencia y estacionalidad
    base_sales = 10
    trend = np.linspace(0, 5, len(dates))
    seasonality = 3 * np.sin(2 * np.pi * np.arange(len(dates)) / 7)
    noise = np.random.normal(0, 2, len(dates))
    sales = base_sales + trend + seasonality + noise
    sales = np.maximum(sales, 0)  # No negativos
    
    return pd.DataFrame({
        'fecha': dates,
        'cantidad': sales.astype(int),
        'producto_id': producto_id
    })

def simple_forecast(df: pd.DataFrame, dias: int) -> Dict[str, Any]:
    """Predicción simple usando promedio móvil"""
    if len(df) < 7:
        # Si hay pocos datos, usar promedio simple
        promedio = df['cantidad'].mean()
        predicciones = [int(promedio)] * dias
    else:
        # Promedio móvil de 7 días
        window = min(7, len(df))
        ultimo_promedio = df['cantidad'].tail(window).mean()
        # Aplicar ligera tendencia
        tendencia = (df['cantidad'].tail(7).mean() - df['cantidad'].head(7).mean()) / 7
        predicciones = []
        for i in range(dias):
            pred = ultimo_promedio + (tendencia * (i + 1))
            predicciones.append(int(max(0, pred)))
    
    fechas_futuras = pd.date_range(
        start=datetime.now() + timedelta(days=1),
        periods=dias,
        freq='D'
    )
    
    return {
        'producto_id': df['producto_id'].iloc[0] if len(df) > 0 else None,
        'predicciones': [
            {
                'fecha': fecha.strftime('%Y-%m-%d'),
                'cantidad_esperada': int(pred)
            }
            for fecha, pred in zip(fechas_futuras, predicciones)
        ],
        'promedio_diario': float(np.mean(predicciones)),
        'total_esperado': int(sum(predicciones))
    }

@app.get("/")
async def root():
    return {
        "service": "AI Service - Inventory System",
        "version": "1.0.0",
        "endpoints": {
            "forecast": "/forecast",
            "alertas": "/alertas",
            "chatbot": "/chatbot"
        }
    }

@app.post("/forecast")
async def forecast(request: ForecastRequest):
    """Predicción de ventas futuras para un producto"""
    try:
        # Obtener datos históricos
        df = get_historical_sales(request.producto_id)
        
        # Generar predicción
        resultado = simple_forecast(df, request.dias)
        
        return resultado
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en predicción: {str(e)}")

@app.get("/alertas")
async def get_alertas():
    """Obtener alertas de stock crítico futuro"""
    try:
        # Simulación de alertas (en producción se analizarían datos reales)
        alertas = [
            {
                "tipo": "warning",
                "mensaje": "Stock bajo: Laptop (5 unidades)",
                "fecha": datetime.now().strftime('%Y-%m-%d'),
                "producto_id": "prod-001"
            },
            {
                "tipo": "critical",
                "mensaje": "Posible ruptura: Monitor en 2 días",
                "fecha": (datetime.now() + timedelta(days=2)).strftime('%Y-%m-%d'),
                "producto_id": "prod-002"
            },
            {
                "tipo": "info",
                "mensaje": "Predicción: Demanda alta de Teclados",
                "fecha": datetime.now().strftime('%Y-%m-%d'),
                "producto_id": "prod-003"
            }
        ]
        
        return {"alertas": alertas}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener alertas: {str(e)}")

@app.post("/chatbot")
async def chatbot(request: ChatRequest):
    """Chatbot RAG para consultas sobre inventario y ventas"""
    try:
        mensaje_lower = request.mensaje.lower()
        
        # Respuestas simples basadas en palabras clave
        if any(word in mensaje_lower for word in ['stock', 'inventario', 'cantidad']):
            respuesta = "El sistema de inventario muestra el stock actual de cada producto. Puedes consultar el inventario en la sección correspondiente del dashboard."
        elif any(word in mensaje_lower for word in ['venta', 'ventas', 'vender']):
            respuesta = "Para realizar una venta, ve a la sección de Ventas y crea una nueva venta. El sistema descontará automáticamente el stock y generará la factura."
        elif any(word in mensaje_lower for word in ['producto', 'productos']):
            respuesta = "Los productos se gestionan en la sección de Inventario. Puedes crear, editar y consultar productos desde ahí."
        elif any(word in mensaje_lower for word in ['reporte', 'reportes', 'kpi']):
            respuesta = "Los reportes están disponibles en la sección de Reportes. Incluyen KPIs, ventas por fecha, productos más vendidos y márgenes."
        elif any(word in mensaje_lower for word in ['factura', 'facturas']):
            respuesta = "Las facturas se generan automáticamente al completar una venta. Puedes consultarlas y descargarlas en formato PDF desde la sección de Facturas."
        else:
            respuesta = "Puedo ayudarte con información sobre inventario, ventas, productos, reportes y facturas. ¿En qué puedo ayudarte específicamente?"
        
        return {
            "respuesta": respuesta,
            "mensaje_original": request.mensaje,
            "contexto": request.contexto
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en chatbot: {str(e)}")

@app.get("/health")
async def health():
    """Health check"""
    return {"status": "ok", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

