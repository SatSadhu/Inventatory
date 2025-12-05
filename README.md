# InvenSystem - Sistema de Gestión de Inventario y Ventas

Sistema completo de gestión de inventario, ventas, facturación e IA desarrollado con Next.js y NestJS.

## 🏗️ Estructura del Proyecto

```
.
├── app/                    # Frontend Next.js
├── components/             # Componentes React
├── lib/                    # Utilidades y servicios API
├── backend/                # Backend NestJS
│   ├── src/
│   │   ├── entities/      # Entidades TypeORM
│   │   ├── modules/        # Módulos del backend
│   │   └── config/         # Configuración
│   └── package.json
└── ai-service/            # Microservicio de IA (FastAPI)
```

## 🚀 Inicio Rápido

### Frontend

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

El frontend estará disponible en `http://localhost:3000`

### Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar .env
cp .env.example .env
# Editar .env con tus credenciales de PostgreSQL

# Iniciar servidor
npm run start:dev
```

El backend estará disponible en `http://localhost:3001`

### Base de Datos

1. Crear base de datos PostgreSQL:
```sql
CREATE DATABASE inventory_db;
```

2. El sistema creará las tablas automáticamente en modo desarrollo.

3. Crear usuario inicial (ver backend/README.md)

## 🔧 Variables de Entorno

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=inventory_db
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
PORT=3001
FRONTEND_URL=http://localhost:3000
AI_SERVICE_URL=http://localhost:8000
```

## 📚 Características

### ✅ Backend Completo
- API REST con NestJS
- PostgreSQL con TypeORM
- Autenticación JWT
- Roles y permisos (Admin, Gerente, Empleado, Auditor)
- CRUD de productos con validaciones
- Sistema de movimientos transaccionales
- Ventas con transacciones SQL
- Generación de facturas PDF
- Reportes y KPIs

### ✅ Frontend Moderno
- Next.js 16 con App Router
- TypeScript
- Tailwind CSS
- Componentes UI con shadcn/ui
- Integración completa con backend
- Dashboard interactivo
- Gráficos con Recharts

### ✅ Microservicio de IA
- FastAPI con Python
- Predicción de ventas
- Alertas de stock
- Chatbot RAG

## 🔐 Roles y Permisos

- **Admin**: Acceso completo
- **Gerente**: Gestión de ventas, reportes, inventario
- **Empleado**: Ventas, consulta de inventario
- **Auditor**: Solo lectura

## 📖 Documentación API

Una vez iniciado el backend, visita:
`http://localhost:3001/api/docs`

## 🧪 Testing

```bash
# Backend
cd backend
npm run test

# Frontend
pnpm test
```

## 🚢 Deploy

### Backend
- Railway / Render
- PostgreSQL en producción con backups

### Frontend
- Vercel / Netlify

### IA Service
- Docker + FastAPI
- Railway / Render

## 📝 Notas

- El sistema usa transacciones SQL para garantizar integridad de datos
- Los movimientos de inventario nunca modifican stock directamente
- Las ventas generan facturas automáticamente
- Los reportes están optimizados con índices en la BD

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

MIT

