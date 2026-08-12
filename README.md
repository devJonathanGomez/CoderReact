# NOVA Home Store

Aplicación e-commerce en React para una tienda de objetos de hogar y aromas. Incluye listado de productos, filtros por categoría, carrito de compras, detalle de producto, checkout y persistencia local del carrito.

## Funcionalidades principales

- Navegación entre páginas con React Router
- Listado de productos por categoría y todos los productos
- Página de detalle de producto con selección de cantidad
- Carrito con actualización de cantidades y eliminación de ítems
- Checkout simple con formulario
- Persistencia del carrito en `localStorage`
- Carga inicial de productos en Firebase Firestore mediante `seed.js`

## Tecnologías

- React 19
- Vite
- Tailwind CSS 4
- Firebase Firestore
- React Router DOM

## Estructura del proyecto

- `src/main.jsx`: punto de entrada y configuración de `BrowserRouter` y `CartProvider`
- `src/App.jsx`: rutas principales de la aplicación
- `src/context/CartContext.jsx`: estado global del carrito
- `src/services/firebase.js`: inicialización de Firebase
- `src/services/products.js`: consultas a Firestore para obtener productos
- `seed.js`: script para cargar datos de ejemplo en Firestore
- `src/components/`: componentes UI de Navbar, carrito, listado, detalle, checkout y footer
- `src/index.css`: estilos base y variables de tema con Tailwind

## Requisitos previos

- Node.js 18+ recomendado
- pnpm instalado globalmente
- Proyecto configurado con credenciales de Firebase

## Instalación

1. Instala dependencias:

```bash
pnpm install
```

2. Crea un archivo `.env` en la raíz del proyecto con las credenciales de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

> El archivo `.env` no está incluido en el repositorio por motivos de seguridad.

## Carga de datos de ejemplo

Ejecuta el script de seed para cargar los productos de ejemplo en Firestore (o cargarlos manualmete):

```bash
pnpm seed
```

Asegúrate de tener Firebase configurado correctamente antes de ejecutar este script.

## Comandos útiles

- `pnpm dev`: inicia el servidor de desarrollo
- `pnpm build`: genera la versión de producción
- `pnpm preview`: sirve la versión producida
- `pnpm seed`: carga productos de ejemplo en Firestore

## Uso

1. Ejecuta `pnpm dev`
2. Abre `http://localhost:5173`
3. Navega por categorías, abre el detalle de un producto, agrégalo al carrito y procede a checkout.

## Información adicional

- El título de la aplicación se define en `index.html` como `NOVA Home`.
- Los productos de ejemplo usan imágenes de Unsplash y se cargan con la colección `products` en Firestore.
- El carrito se mantiene en el navegador gracias a `localStorage`.

## Notas

- Si no tienes credenciales de Firebase, la aplicación no se podrá conectar a Firestore.
- Puedes personalizar el diseño en `src/index.css` y ampliar categorías en `src/constants/categories.js`.
