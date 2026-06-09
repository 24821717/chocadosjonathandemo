# Chocados Jonathan Chocados

Sitio web de venta de vehículos chocados en Lonquén, Santiago (Chile). Construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm run start
```

## Despliegue

Configurado para **Netlify** (ver `netlify.toml`). Al conectar el repositorio, Netlify ejecuta `npm run build` y aplica el runtime oficial de Next.js automáticamente.

> Nota: las carpetas `public/_originals/` y `public/_unused/` son respaldos locales de imágenes y están excluidas del repositorio mediante `.gitignore`.
