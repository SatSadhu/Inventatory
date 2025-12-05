# Backend - Sistema de Inventario y Ventas

Backend desarrollado con NestJS, PostgreSQL y TypeORM.

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar `.env` con tus credenciales de PostgreSQL.

3. Ejecutar migraciones (si aplica):
```bash
npm run migration:run
```

4. Iniciar servidor de desarrollo:
```bash
npm run start:dev
```

El servidor estará disponible en `http://localhost:3001`

## 📚 Documentación API

Una vez iniciado el servidor, la documentación Swagger estará disponible en:
`http://localhost:3001/api/docs`

## 🗄️ Base de Datos

El sistema usa PostgreSQL. Asegúrate de tener una base de datos creada antes de iniciar.

### Crear usuario inicial

Puedes crear un usuario administrador ejecutando un script SQL o usando la API:

```sql
INSERT INTO usuarios (id, email, password, nombre, rol, activo, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin@inventory.com',
  '$2b$10$...', -- Hash de bcrypt para 'password123'
  'Administrador',
  'admin',
  true,
  NOW(),
  NOW()
);
```

## 🔐 Autenticación

El sistema usa JWT para autenticación. Para obtener un token:

```bash
POST /auth/login
{
  "email": "admin@inventory.com",
  "password": "password123"
}
```

El token debe incluirse en las peticiones como:
```
Authorization: Bearer <token>
```

## 📦 Módulos

- **Auth**: Autenticación JWT
- **Usuarios**: Gestión de usuarios y roles
- **Productos**: CRUD de productos
- **Movimientos**: Movimientos de inventario (entrada, salida, ajuste)
- **Ventas**: Proceso completo de ventas con transacciones
- **Facturas**: Generación de facturas y PDFs
- **Reportes**: KPIs y reportes analíticos
- **IA**: Integración con microservicio de IA

## 🧪 Testing

```bash
npm run test
npm run test:e2e
```

