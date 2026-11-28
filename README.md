# NEXO · Tech Marketplace

Laboratorio 15 y TAREA: Express 5 + Next.js 16 + TiDB Cloud (MySQL, Sequelize y TLS con certificados verificados). Catálogo editorial con fotografías de productos, categorías, búsqueda, orden, detalle y administración CRUD.

## Ejecutar

Node.js 22 LTS y npm. Copiar `.env.example` de cada proyecto a `.env` (backend) y `.env.local` (frontend). Completar las credenciales de TiDB y generar un JWT_SECRET aleatorio de al menos 32 caracteres. Definir las cuentas de demostración mediante DEMO_ADMIN_EMAIL/PASSWORD y DEMO_CUSTOMER_EMAIL/PASSWORD: nunca se incluyen contraseñas reales en Git.

```bash
cd backend-marketplace
npm ci
npm run seed
npm run dev
```

En otra terminal:

```bash
cd frontend-marketplace
npm ci
npm run dev
```

Abrir http://localhost:3000. La migración de `database/prepare.js` crea roles, usuarios y categorías y agrega CategoryId/ImageUrl sin eliminar productos. `database/schema.sql` documenta las cuatro tablas y `seed.sql` carga cinco productos sin duplicar nombres. Los usuarios iniciales se crean solo si no existen; no se cambian sus contraseñas ni roles.

## Acceso y API

El registro público siempre crea CUSTOMER. Contraseñas bcrypt, JWT HS256 de dos horas, validación de usuario y rol actual contra TiDB en cada solicitud. El frontend conserva la sesión en cookie HttpOnly, SameSite=Lax y Secure en producción; el token no se expone a JavaScript ni localStorage. Proxy y páginas protegen las rutas, y Express verifica todos los permisos.

| Ruta | CUSTOMER | ADMIN |
|---|---|---|
| `/`, `/products/[id]` | Sí | Sí |
| `/admin` | No | Sí |
| GET `/api/products`, `/api/products/:id`, `/api/categories` | Sí | Sí |
| POST/PUT/DELETE `/api/products` | No | Sí |

`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`. Para pruebas directas usar `Authorization: Bearer <token>`. POST/PUT aceptan nombre, precio, descripcion, CategoryId e ImageUrl (HTTPS o recurso `/products/`). GET `/api/products?category=1` filtra categorías.

## Desplegar

Backend Render Free: directorio `backend-marketplace`, build `npm ci --omit=dev`, start `npm start`, health `/health`. `render.yaml` documenta los parámetros. Guardar DB_*, JWT_SECRET y DEMO_* solamente en variables privadas de Render. Configurar FRONTEND_ORIGIN con el dominio exacto de Vercel; los orígenes ajenos reciben 403.

Frontend Vercel: framework Next.js, directorio `frontend-marketplace`, API_URL y NEXT_PUBLIC_API_URL con la URL HTTPS del backend seguida de `/api`. El frontend usa un intermediario del mismo origen para proteger la cookie. No necesita claves de TiDB ni JWT_SECRET. Las instancias gratuitas de Render pueden tardar en despertar después de estar inactivas.

## Validación

```bash
cd backend-marketplace
npm run test:integration
cd ../frontend-marketplace
npm run lint
npm run build
```

La integración valida autenticación, matriz de permisos, registro CUSTOMER, categoría, imagen, CRUD, persistencia SQL, 400/401/403/404/409 y CORS. Usa registros temporales propios y los limpia. `TEST_API_URL` permite probar el backend desplegado y `TEST_FRONTEND_ORIGIN` su dominio autorizado. Resultados sin secretos en `docs/resultados-tarea.json`.

## Evidencias y recursos

El Word está en `docs/`; capturas de la etapa principal en `docs/capturas` y de la tarea en `docs/capturas-tarea`. Las contraseñas de demostración se entregan únicamente en el Word privado, nunca en la copia pública. Fotografías de fabricantes y fuentes en `frontend-marketplace/public/products/sources.json`, con uso académico. Portada generada para esta demostración; productos y precios son datos de prueba, sin pago ni compra real.

`.gitignore` excluye credenciales, dependencias, compilaciones, logs y ajustes locales. Se versionan los ejemplos vacíos y los archivos package-lock para reproducir la instalación.
