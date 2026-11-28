# Mini Marketplace

Laboratorio 15 de Tecsup: conexión entre backend Express 5 y frontend Next.js con TypeScript. Los productos se guardan realmente en TiDB Cloud Starter mediante MySQL, mysql2 y Sequelize con TLS y validación de certificados.

## Alcance

Procedimiento principal del laboratorio, sin la sección TAREA: catálogo, detalle y administración con registro, edición y eliminación de productos. Las ilustraciones SVG pertenecen al frontend; no se agregan ImageUrl, categorías, usuarios ni roles. No se despliega en Render ni Vercel en esta etapa.

## Requisitos

Node.js 20.9 o superior, npm, una instancia TiDB Cloud Starter compatible con MySQL y acceso de red autorizado. Este proyecto se verificó con Node 26.12.1.

## Estructura

- `backend-marketplace/src/config/database.js`: Sequelize y TLS.
- `backend-marketplace/src/models/Product.js`: modelo products.
- `backend-marketplace/src/controllers/product.controller.js`: CRUD y validaciones.
- `backend-marketplace/src/routes/products.js`: cinco endpoints.
- `backend-marketplace/src/app.js` y `server.js`: middleware y arranque.
- `backend-marketplace/database/schema.sql`: creación opcional de la base y tabla, compatible con el modelo.
- `backend-marketplace/database/seed.sql`: cinco productos, carga repetible sin duplicar nombres.
- `frontend-marketplace/app`: inicio, detalle y administración.
- `frontend-marketplace/components`: navegación, pie e ilustraciones.
- `docs`: pruebas y evidencias.

## Configuración de TiDB Cloud

Crear una instancia Starter MySQL con límite $0. Obtener host, puerto 4000 y usuario desde Connect. Generar y guardar la contraseña de forma privada. Autorizar la IP del equipo en TiDB Cloud. En SQL Editor ejecutar:

```sql
CREATE DATABASE IF NOT EXISTS marketplace_lab15;
```

Copiar los archivos de ejemplo:

```bash
cp backend-marketplace/.env.example backend-marketplace/.env
cp frontend-marketplace/.env.example frontend-marketplace/.env.local
```

Completar en el backend DB_HOST, DB_PORT=4000, DB_NAME=marketplace_lab15, DB_USER, DB_PASSWORD, DB_SSL=true, PORT=3001 y FRONTEND_ORIGIN=http://localhost:3000. El frontend únicamente necesita NEXT_PUBLIC_API_URL=http://localhost:3001/api. Ninguna credencial de base de datos debe ir en el frontend.

## Instalación y ejecución

Terminal 1:

```bash
cd backend-marketplace
npm ci
npm run dev
```

El arranque ejecuta `sequelize.authenticate()` y `sequelize.sync()` sin force ni alter. Después inicia el puerto 3001. Para insertar laptop, mouse, monitor, audífonos y teclado, desde otra terminal:

```bash
cd backend-marketplace
npm run seed
```

El mismo `database/seed.sql` puede ejecutarse directamente en SQL Editor de TiDB Cloud con marketplace_lab15 seleccionado, una vez creada la tabla por Sequelize. Cada INSERT comprueba el nombre antes de insertar. La carga inicial no modifica productos existentes.

Terminal 2:

```bash
cd frontend-marketplace
npm ci
npm run dev
```

Abrir http://localhost:3000 y http://localhost:3000/admin. El frontend usa fetch con cache no-store y el administrador actualiza la lista tras cada operación.

## Endpoints y Thunder Client

| Método | Ruta | Respuesta esperada |
| --- | --- | --- |
| GET | /api/products | 200, listado |
| GET | /api/products/:id | 200 o 404 |
| POST | /api/products | 201 |
| PUT | /api/products/:id | 200 o 404 |
| DELETE | /api/products/:id | 200 o 404 |

Abrir `docs/pruebas.http` para consultar las solicitudes o importar `docs/marketplace.postman_collection.json` en Thunder Client. Crear primero un producto temporal, copiar el ID devuelto y usarlo en GET, PUT y DELETE. No asumir IDs consecutivos: TiDB puede reservar bloques de IDs. Los cuerpos POST y PUT incluyen nombre, precio y descripción; Content-Type: application/json.

## Verificación

```bash
cd backend-marketplace
npm run test:integration
cd ../frontend-marketplace
npm run lint
npm run build
```

La prueba de integración realiza solicitudes HTTP y verifica con Sequelize la creación, actualización y eliminación en TiDB Cloud. Crea únicamente un registro temporal propio y lo elimina. Incluye validaciones 400 y respuestas 404. Los resultados se guardan en `docs/resultados-integracion.json`.

## Solución de problemas

- Credenciales ausentes: completar el .env del backend; nunca publicarlo.
- Acceso denegado: revisar usuario completo, contraseña, base y permiso de IP en TiDB Cloud.
- TLS: verificar reloj y certificados del equipo. No usar rejectUnauthorized=false.
- Puerto ocupado: cerrar el proceso anterior o ajustar puertos y variables de ambos proyectos.
- Catálogo no disponible: iniciar el backend antes del frontend y revisar NEXT_PUBLIC_API_URL.
- CORS: usar localhost:3000; si cambia el origen local, ajustar FRONTEND_ORIGIN y reiniciar.

## Repositorio

https://github.com/luisdionicio-lgtm/LAB15-BACKEND-FRONTEND

Los .gitignore excluyen .env, .env.local, node_modules, .next, compilaciones y logs. Se incluyen .env.example y package-lock.json para reproducir la instalación.

## Evidencias

[Word del laboratorio con capturas](docs/GLAB-S15-EAREVALO-2026-1-COMPLETADO.docx). Las capturas originales están en `docs/capturas`. Incluyen únicamente la configuración y consulta SQL en TiDB Cloud, pruebas CRUD en Thunder Client y el marketplace funcionando. El Word conserva los ejemplos de código de la guía original; se retiraron las capturas adicionales del código desarrollado.
