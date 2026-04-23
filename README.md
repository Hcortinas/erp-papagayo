# ERP Papagayo 🦜

Sistema de gestión institucional para el **Museo Interactivo Papagayo**. Plataforma ERP open source inspirada en Odoo, construida con tecnología moderna y orientada a las necesidades específicas del museo.

---

## Módulos

| Módulo | Descripción |
|---|---|
| 👤 **Recursos Humanos** | Personal, nómina, asistencias, vacaciones |
| ₱ **Contabilidad** | Presupuesto, pólizas, cuentas por pagar |
| ⚖ **Jurídica** | Contratos, litigios, vencimientos |
| 📋 **Administrativa** | Trámites, oficios, solicitudes de compra |
| 🔧 **Mantenimiento** | Órdenes de trabajo, activos, preventivo |
| 📦 **Recursos Materiales** | Inventario, almacén, solicitudes |
| 💻 **Sistemas** | Tickets, equipos, licencias, servidores |
| 🎨 **Museografía** | Exhibiciones, salas, piezas, colecciones |

---

## Stack tecnológico

```
Backend:   Python 3.11 · FastAPI · SQLAlchemy · Alembic · Pydantic
Base datos: PostgreSQL 15
Frontend:  JavaScript · React 18 · Vite · React Query · React Router
Auth:      JWT (python-jose)
Infra:     Docker · Docker Compose
```

---

## Estructura del proyecto

```
erp-papagayo/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── endpoints/      ← Rutas REST por módulo
│   │   ├── models/             ← Modelos ORM (SQLAlchemy)
│   │   ├── schemas/            ← Validación Pydantic
│   │   └── core/               ← Config, auth, DB session
│   ├── alembic/                ← Migraciones de base de datos
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── modules/            ← Un directorio por módulo
│   │   ├── components/         ← Componentes reutilizables
│   │   ├── api/                ← Clientes HTTP hacia FastAPI
│   │   └── hooks/              ← Custom hooks (React Query)
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── docker-compose.dev.yml
└── README.md
```

---

## Instalación y ejecución

### Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) y Docker Compose
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/erp-papagayo.git
cd erp-papagayo
```

### 2. Configurar variables de entorno

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Editar `backend/.env` con tus valores:

```env
DATABASE_URL=postgresql://erp_user:erp_pass@db:5432/erp_papagayo
SECRET_KEY=tu_clave_secreta_muy_larga_aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=480
```

### 3. Levantar con Docker Compose

```bash
docker compose up --build
```

La aplicación estará disponible en:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Docs API (Swagger):** http://localhost:8000/docs

### Desarrollo local (sin Docker)

**Backend:**

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

---

## Base de datos

Las migraciones se manejan con **Alembic**. Para crear una nueva migración:

```bash
cd backend
alembic revision --autogenerate -m "descripcion del cambio"
alembic upgrade head
```

Para revertir la última migración:

```bash
alembic downgrade -1
```

---

## API REST

La API sigue convenciones REST estándar. Todos los endpoints requieren autenticación JWT excepto `/auth/login`.

Ejemplo de autenticación:

```bash
# Obtener token
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'

# Usar token
curl http://localhost:8000/api/rrhh/empleados \
  -H "Authorization: Bearer TU_TOKEN"
```

Documentación interactiva completa: http://localhost:8000/docs

---

## Flujo de contribución

```bash
# 1. Crear rama para tu feature o fix
git checkout -b feature/nombre-del-modulo

# 2. Hacer cambios y commits descriptivos
git add .
git commit -m "feat(rrhh): agregar endpoint de nómina quincenal"

# 3. Push y Pull Request
git push origin feature/nombre-del-modulo
```

### Convención de commits

```
feat(modulo):     nueva funcionalidad
fix(modulo):      corrección de bug
docs:             cambios en documentación
refactor(modulo): refactorización sin cambio de funcionalidad
chore:            tareas de mantenimiento (deps, config)
```

---

## Roadmap

- [x] Prototipo UI con los 8 módulos
- [x] Estructura base del proyecto
- [ ] Backend: modelos y migraciones (RRHH + Contabilidad)
- [ ] Backend: API REST con FastAPI
- [ ] Frontend: conexión con API real
- [ ] Autenticación y roles de usuario
- [ ] Reportes y exportación PDF/Excel
- [ ] Notificaciones y alertas automáticas
- [ ] Panel de configuración por módulo

---

## Licencia

MIT License — libre para uso institucional y educativo.

---

*Desarrollado para el Museo Interactivo Papagayo · Villahermosa, Tabasco*
