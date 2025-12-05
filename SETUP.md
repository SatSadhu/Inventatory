# Guía de Configuración - InvenSystem

## 📋 Requisitos Previos

- Node.js 18+ y npm/pnpm
- PostgreSQL 14+
- Python 3.11+ (para microservicio de IA)
- Git

## 🚀 Configuración Paso a Paso

### 1. Clonar y Preparar el Proyecto

```bash
# Ya tienes el proyecto, asegúrate de estar en el directorio raíz
cd inventory-and-sales-frontend
```

### 2. Configurar Base de Datos PostgreSQL

```sql
-- Conectar a PostgreSQL
CREATE DATABASE inventory_db;

-- El sistema creará las tablas automáticamente en desarrollo
```

### 3. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# Crear archivo .env
cp .env.example .env

# Editar .env con tus credenciales:
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=tu_password
# DB_DATABASE=inventory_db
# JWT_SECRET=tu-secret-key-seguro
# JWT_EXPIRES_IN=7d
# PORT=3001
# FRONTEND_URL=http://localhost:3000
# AI_SERVICE_URL=http://localhost:8000
```

### 4. Crear Usuario Inicial

Ejecuta este script SQL en PostgreSQL (o usa la API después de iniciar):

```sql
-- Crear usuario administrador
-- Password: 'admin123' (hash bcrypt)
INSERT INTO usuarios (id, email, password, nombre, rol, activo, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin@inventory.com',
  '$2b$10$rOzJ8K8qK8qK8qK8qK8qK.8qK8qK8qK8qK8qK8qK8qK8qK8qK8qK', -- Cambiar por hash real
  'Administrador',
  'admin',
  true,
  NOW(),
  NOW()
);
```

**Nota**: Para generar el hash correcto, puedes usar:
```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('admin123', 10).then(h => console.log(h))"
```

### 5. Iniciar Backend

```bash
cd backend
npm run start:dev
```

El backend estará en `http://localhost:3001`
Documentación Swagger: `http://localhost:3001/api/docs`

### 6. Configurar Frontend

```bash
# Volver al directorio raíz
cd ..

# Instalar dependencias
pnpm install

# Crear .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local
```

### 7. Iniciar Frontend

```bash
pnpm dev
```

El frontend estará en `http://localhost:3000`

### 8. Configurar Microservicio de IA (Opcional)

```bash
cd ai-service

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Iniciar servicio
uvicorn main:app --reload --port 8000
```

El servicio de IA estará en `http://localhost:8000`

## ✅ Verificación

1. **Backend**: Visita `http://localhost:3001/health` - debe responder `{"status":"ok"}`
2. **Frontend**: Visita `http://localhost:3000` - debe mostrar la página de login
3. **API Docs**: Visita `http://localhost:3001/api/docs` - debe mostrar Swagger UI
4. **IA Service**: Visita `http://localhost:8000/health` - debe responder `{"status":"ok"}`

## 🔐 Login Inicial

- Email: `admin@inventory.com`
- Password: `admin123` (o el que hayas configurado)

## 🐛 Solución de Problemas

### Error de conexión a PostgreSQL
- Verifica que PostgreSQL esté corriendo
- Verifica credenciales en `.env`
- Verifica que la base de datos exista

### Error de CORS
- Verifica `FRONTEND_URL` en `.env` del backend
- Asegúrate de que coincida con la URL del frontend

### Error de autenticación
- Verifica que el token JWT esté configurado
- Revisa que el usuario exista en la BD
- Verifica que el hash de la contraseña sea correcto

### Error al generar PDF
- Asegúrate de que el directorio `backend/uploads/facturas` exista
- Verifica permisos de escritura

## 📝 Próximos Pasos

1. Crear más usuarios desde la interfaz
2. Agregar productos al inventario
3. Realizar ventas de prueba
4. Revisar reportes y KPIs
5. Probar funcionalidades de IA

## 🔄 Desarrollo

Para desarrollo continuo:

```bash
# Terminal 1: Backend
cd backend && npm run start:dev

# Terminal 2: Frontend
pnpm dev

# Terminal 3: IA Service (opcional)
cd ai-service && uvicorn main:app --reload
```

