# MELI

Buscador de productos con la estética original de Mercado Libre: cabecera amarilla, fondo gris, resultados en lista y detalle con galería. Adaptado a escritorio y celular.

## Datos
Por defecto consulta el catálogo completo de DummyJSON (`/products?limit=0`), sin un listado fijo de productos. Búsqueda, categorías, orden de precios, paginación e imágenes se resuelven sobre esa respuesta real de la API de prueba. Los precios USD de la API de prueba se muestran en pesos argentinos con el factor fijo de 1500 solicitado para esta aplicación. Los importes que ya vienen en ARS no se convierten nuevamente. No procesa pagos.

La integración original de Mercado Libre se conserva en `api/`. Puede usarse configurando `REACT_APP_API_URL` con la dirección del backend. La API de Mercado Libre requiere acceso autorizado; no incluir credenciales en variables del frontend.

## Desarrollo
Node 24.

```sh
cd client
npm install --legacy-peer-deps
npm start
```

`npm run build` genera `client/build`. Para alojarlo bajo una subruta, definir `PUBLIC_URL` al compilar. Las rutas `/items` y `/items/:id` requieren fallback a `index.html`; Netlify y Vercel tienen configuración incluida.
