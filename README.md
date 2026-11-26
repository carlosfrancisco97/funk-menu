# FUNK & VerdeAzzul Bacalar — Menú Digital

Menú digital interactivo y multilingüe para **FUNK Resto-Club**, **VerdeAzzul** y **Wood Fire Funky Oven** (Hotel BoaBoa, Bacalar, Q.R.).

## Características

- **6 idiomas** (`ES`, `EN`, `FR`, `DE`, `PT`, `IT`) con autodetección del navegador, persistencia en `localStorage` y soporte por query param (`?lang=en`, `?lang=fr`, etc.).
- **4 cartas integradas** con horarios en vivo (indicador de servicio activo):
  - **FUNK** (`am.`, `pm.` y postres)
  - **VerdeAzzul** (cocina y postres)
  - **Wood Fire Funky Oven** (pizzas y panuozzos)
  - **Vinos & Bebidas** (carta de vinos con filtro por categoría, coctelería y bebidas frescas)
- **Buscador instantáneo** por platillo, ingrediente, vino u opción.
- **Diseño mobile-first** optimizado para escaneo con código QR y despliegue en Vercel.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router + Turbopack)
- React 19 + TypeScript
- Tailwind CSS 4
- Lucide Icons

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Build de producción

```bash
npm run build
npm run start
```

## Estructura principal

```text
src/
├── app/            # Layout, estilos globales y página principal
├── components/     # HomeLanding, SectionView, MenuApp, LanguageSwitcher, BrandMarks
├── data/           # Cartas (funk-menu, verde-azzul-menu, pizzas-menu, drinks-menu, sections)
├── i18n/           # Configuración y traducciones UI en 6 idiomas
└── types/          # Tipos TypeScript del menú
public/
└── images/         # Identidad visual, banners y fotografía de vinos
```
