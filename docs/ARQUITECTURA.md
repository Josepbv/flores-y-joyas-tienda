# Flores y Joyas · Tienda online · Arquitectura (v1 / MVP)

Documento de planificación. Va en `docs/ARQUITECTURA.md` del repositorio y se actualiza si cambia algo de la estructura.

## Decisiones

| Tema | Decisión |
|---|---|
| Framework | React + Vite |
| Lenguaje | TypeScript |
| Rutas | React Router |
| Datos | JSON local (`src/data/productos.json`), leído a través de un servicio |
| Estado global | Solo el carrito: Context + `useReducer`, guardado en `localStorage` |
| Estilos | CSS Modules (un `.module.css` por componente) + variables CSS globales |
| Backend | No hay en v1. El servicio de productos es `async` para poder cambiarlo por una API sin tocar las páginas |
| Despliegue | Vercel (con GitHub Pages, `BrowserRouter` necesita configuración extra) |
| Nombres | Código en castellano y siempre igual: componentes en PascalCase, funciones y variables en camelCase |

## Alcance del MVP

Entra en la v1:
- Catálogo con filtro por categoría y búsqueda por nombre
- Ficha de producto
- Carrito persistente: añadir, quitar, cambiar cantidad (sin pasar del stock) y total
- Checkout simulado: formulario validado, confirmación y vaciado del carrito

Queda fuera de la v1: usuarios y login, pagos reales, backend, panel de administración y favoritos.

## Rutas

| Ruta | Página |
|---|---|
| `/` | `CatalogoPage` |
| `/producto/:id` | `ProductoPage` |
| `/carrito` | `CarritoPage` |
| `/checkout` | `CheckoutPage` (si el carrito está vacío, redirige a `/carrito`) |
| `/pedido-confirmado` | `ConfirmacionPage` |
| `*` | `NotFoundPage` |

## Modelo de datos

```ts
// src/types/producto.ts
export type Categoria = 'pendientes' | 'collares' | 'pulseras' | 'anillos';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;        // en céntimos (1250 = 12,50 €), así se evitan errores de decimales
  categoria: Categoria;
  imagenes: string[];    // rutas dentro de /public/img/productos/
  stock: number;
}

// src/types/carrito.ts
export interface LineaCarrito {
  productoId: string;
  cantidad: number;
}

export type AccionCarrito =
  | { tipo: 'AGREGAR'; productoId: string; cantidad: number }
  | { tipo: 'QUITAR'; productoId: string }
  | { tipo: 'CAMBIAR_CANTIDAD'; productoId: string; cantidad: number }
  | { tipo: 'VACIAR' };

// src/types/pedido.ts
export interface DatosPedido {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
}
```

El carrito guarda solo `productoId` y `cantidad`. El nombre, el precio y la imagen se buscan en los productos, así no se duplican datos.

## Árbol de componentes

```mermaid
graph TD
  main[main.tsx] --> BR[BrowserRouter]
  BR --> CP[CarritoProvider]
  CP --> App[App.tsx · define las rutas]
  App --> Layout
  Layout --> Cabecera
  Layout --> Outlet[página actual]
  Layout --> Pie
  Cabecera --> IconoCarrito[IconoCarrito · contador]

  Outlet --> CatalogoPage
  CatalogoPage --> FiltroCategoria
  CatalogoPage --> Buscador
  CatalogoPage --> TarjetaProducto

  Outlet --> ProductoPage
  ProductoPage --> GaleriaImagenes
  ProductoPage --> SelectorCantidad

  Outlet --> CarritoPage
  CarritoPage --> FilaCarrito
  FilaCarrito --> SelectorCantidad
  CarritoPage --> ResumenCarrito

  Outlet --> CheckoutPage
  CheckoutPage --> FormularioPedido
  CheckoutPage --> ResumenCarrito

  Outlet --> ConfirmacionPage
  Outlet --> NotFoundPage
```

## Flujo de datos

```mermaid
graph LR
  JSON[productos.json] --> S[productosService]
  S --> CatalogoPage
  S --> ProductoPage
  S --> CarritoPage
  S --> CheckoutPage

  CTX[CarritoContext<br/>useReducer + localStorage]
  ProductoPage -- AGREGAR --> CTX
  CarritoPage -- QUITAR / CAMBIAR_CANTIDAD --> CTX
  CheckoutPage -- VACIAR --> CTX
  CTX -- líneas y total --> IconoCarrito
  CTX -- líneas y total --> CarritoPage
  CTX -- líneas y total --> CheckoutPage
```

Regla: las páginas piden los datos y los pasan por props. Los componentes de `components/` no leen el JSON ni el contexto, solo reciben props. La excepción es `IconoCarrito`, que lee el contexto para mostrar el contador.

## Estructura de carpetas

```
flores-y-joyas-tienda/
├── docs/
│   └── ARQUITECTURA.md
├── public/
│   └── img/productos/
├── src/
│   ├── main.tsx                  # monta la app con BrowserRouter y CarritoProvider
│   ├── App.tsx                   # solo las rutas
│   ├── types/
│   │   ├── producto.ts
│   │   ├── carrito.ts
│   │   └── pedido.ts
│   ├── data/
│   │   └── productos.json
│   ├── services/
│   │   └── productosService.ts   # getProductos(), getProductoPorId(id)
│   ├── context/
│   │   ├── CarritoContext.tsx    # Provider: useReducer + sincronización con localStorage
│   │   └── carritoReducer.ts     # función pura: (estado, acción) => nuevo estado
│   ├── hooks/
│   │   └── useCarrito.ts         # acceso al contexto + totales calculados
│   ├── components/               # reutilizables, solo props
│   │   ├── Layout/
│   │   ├── Cabecera/
│   │   ├── IconoCarrito/
│   │   ├── Pie/
│   │   ├── TarjetaProducto/
│   │   ├── SelectorCantidad/
│   │   ├── ResumenCarrito/
│   │   └── Boton/
│   ├── pages/                    # una carpeta por ruta
│   │   ├── CatalogoPage/         # + FiltroCategoria, Buscador
│   │   ├── ProductoPage/         # + GaleriaImagenes
│   │   ├── CarritoPage/          # + FilaCarrito
│   │   ├── CheckoutPage/         # + FormularioPedido
│   │   ├── ConfirmacionPage/
│   │   └── NotFoundPage/
│   ├── utils/
│   │   ├── formatearPrecio.ts    # 1250 -> "12,50 €"
│   │   └── validarPedido.ts      # devuelve un objeto con los errores de cada campo
│   └── styles/
│       ├── variables.css         # colores, tipografía, espaciados
│       └── global.css
├── README.md
└── package.json
```

Cada componente tiene su carpeta con dos archivos: `Nombre.tsx` y `Nombre.module.css`. Los componentes que solo usa una página van dentro de la carpeta de esa página.

## Fases de trabajo

Cada fase termina con la app funcionando y un commit.

0. **Esqueleto.** Proyecto Vite `react-ts`, instalar `react-router-dom`, crear carpetas y archivos vacíos, repo en GitHub.
1. **Datos.** Tipos, `productos.json` con 8-12 productos reales y `productosService`.
2. **Navegación.** `Layout`, `Cabecera`, `Pie` y las rutas con páginas que solo muestran su título.
3. **Catálogo.** `TarjetaProducto`, rejilla, filtro por categoría y buscador (con `useState`).
4. **Ficha de producto.** Leer `:id`, galería, selector de cantidad y botón «Añadir» (aún sin carrito real).
5. **Carrito.** Reducer, contexto, `localStorage`, contador en la cabecera y página del carrito.
6. **Checkout.** Formulario controlado, validación, confirmación y vaciado del carrito.
7. **Acabado.** Responsive, accesibilidad básica (alt, labels, foco visible, contraste), README con capturas y despliegue en Vercel.
