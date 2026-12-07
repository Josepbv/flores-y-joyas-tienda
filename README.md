# Flores y Joyas · Tienda online

Tienda online de **Flores y Joyas**, un negocio de bisutería artesanal hecha con flores naturales. Es una aplicación de una sola página (SPA) con React y TypeScript: catálogo con filtros, ficha de producto, carrito persistente y proceso de compra simulado.

> **Estado:** en desarrollo. La hoja de ruta de abajo muestra qué está hecho y qué falta.

## Tecnologías

- React + TypeScript
- Vite
- React Router
- CSS Modules
- Context API + `useReducer` para el carrito, guardado en `localStorage`

## Arquitectura

El proyecto se planificó antes de escribir código: modelo de datos, rutas, árbol de componentes, flujo de datos y estructura de carpetas.

[docs/ARQUITECTURA.md](docs/ARQUITECTURA.md)

## Hoja de ruta

- [x] **Fase 0 · Esqueleto:** proyecto Vite, React Router y estructura de carpetas
- [x] **Fase 1 · Datos:** tipos, catálogo de productos en JSON y servicio de productos
- [x] **Fase 2 · Navegación:** layout, cabecera, pie y rutas
- [ ] **Fase 3 · Catálogo:** tarjetas de producto, filtro por categoría y buscador
- [ ] **Fase 4 · Ficha de producto:** galería, selector de cantidad y añadir al carrito
- [ ] **Fase 5 · Carrito:** reducer, contexto, persistencia y contador en la cabecera
- [ ] **Fase 6 · Checkout:** formulario validado y confirmación del pedido
- [ ] **Fase 7 · Acabado:** responsive, accesibilidad y despliegue

## Ejecutar en local

Requiere Node.js 24 o superior.

```bash
npm install
npm run dev
```

La aplicación se abre en `http://localhost:5173`.

## Autor

Josep Barrué Vicent · [LinkedIn](https://www.linkedin.com/in/josep-barrue-vicent)
