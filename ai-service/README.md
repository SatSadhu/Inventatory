# Microservicio de IA - Inventory System

Microservicio desarrollado con FastAPI para predicciones, alertas y chatbot.

## 🚀 Instalación

1. Crear entorno virtual:
```bash
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

2. Instalar dependencias:
```bash
pip install -r requirements.txt
```

3. Iniciar servidor:
```bash
uvicorn main:app --reload --port 8000
```

El servicio estará disponible en `http://localhost:8000`

## 📚 Endpoints

### GET /
Información del servicio

### POST /forecast
Predicción de ventas futuras
```json
{
  "producto_id": "prod-001",
  "dias": 30
}
```

### GET /alertas
Obtener alertas de stock crítico

### POST /chatbot
Chatbot para consultas
```json
{
  "mensaje": "¿Cuál es el stock actual?",
  "contexto": {}
}
```

### GET /health
Health check

## 🔧 Desarrollo

Para desarrollo con recarga automática:
```bash
uvicorn main:app --reload
```

## 🐳 Docker

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📝 Notas

- En producción, conectar con la base de datos real para obtener datos históricos
- Implementar modelos más avanzados (Prophet, ARIMA, XGBoost) según necesidad
- Integrar LangChain para RAG más sofisticado

