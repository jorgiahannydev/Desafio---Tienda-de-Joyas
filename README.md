# Desafio - Tienda de Joyas

API REST para consultar el inventario de joyas de My Precious Spa.

## Instalacion

```bash
npm install
cp .env.example .env
```

Edita `.env` con las credenciales de PostgreSQL y crea la base de datos con:

```bash
psql -f database/schema.sql
```

## Ejecucion

```bash
npm run dev
```

Por defecto la API escucha en `http://127.0.0.1:3000`. Puedes cambiar `PORT` y `HOST` desde `.env`.

## Reportes de actividad

Cada consulta realizada a la API queda registrada en consola y tambien en `logs/requests.log`.
El archivo se crea automaticamente con registros como:

```txt
[2026-07-08T03:06:20.513Z] GET /joyas?limits=3&page=2&order_by=stock_ASC - IP: ::1
```

## Estructura

```txt
src/
  config/          # Variables de entorno
  db/              # Conexion modular a PostgreSQL
  services/        # Logica de negocio y validaciones
  controllers/     # Handlers HTTP
  models/          # Consultas SQL con try...catch
  routes/          # Rutas de la API
  helpers/         # Validadores y HATEOAS
  middlewares/     # Logger, 404 y errores
  app.js           # Configuracion de Express
  server.js        # Arranque: DB + servidor HTTP
```

Al iniciar veras dos mensajes independientes:

1. `Base de datos conectada correctamente (...)`
2. `Servidor escuchando en http://...`

## Endpoints

- `GET /joyas?limits=3&page=2&order_by=stock_ASC`
- `GET /joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros&metal=plata`
- `GET /joyas/:id`
- `POST /joyas` (valida campos obligatorios: `nombre`, `categoria`, `metal`, `precio`, `stock`)

`order_by` acepta solo los campos `id`, `nombre`, `categoria`, `metal`, `precio` y `stock`, con direccion `ASC` o `DESC`.
