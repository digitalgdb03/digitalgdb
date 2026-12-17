# GDB Software — identidad visual

Nombre del sitio: **Digital G.D.B**.

Base: plantilla **unisex-theme** de Veluxi (Nuxt 2.15 + Vuetify 2), copiada desde
`D:\Development\Others\veluxi_v3\veluxi\packages\unisex-theme`.

- Logo: `logo-gdb.png` (cubos G azul, D naranja, B verde). PNG 2048×2048 con fondo transparente, listo para usar; conviene sacar versiones reducidas para el header y los favicons.
- Mockup de paletas: `paletas-claro-oscuro.jpg`.

## Modo claro — "Tech Clean"

| Uso | Color |
|---|---|
| Fondo | `#FFFFFF` |
| Fondo secundario / tarjetas | `#F1F5F9` |
| Texto principal | `#0F172A` |
| Primario (azul) | `#0284C7` |
| Acento / CTA (naranja) | `#EA580C` |
| Secundario (verde) | `#10B981` |

## Modo oscuro — "Dark Mode Studio"

| Uso | Color |
|---|---|
| Fondo | `#0B1120` |
| Fondo secundario / tarjetas | `#162032` |
| Texto principal | `#F8FAFC` |
| Primario (cian) | `#22D3EE` |
| Secundario (verde) | `#34D399` |
| Acento / CTA (naranja) | `#FB923C` |

## Dónde se aplica en la plantilla

- Colores de Vuetify: `config/vuetify.options.js` (hoy usa deepPurple/purple; el tema ya soporta claro/oscuro con `luxiDarkMode`).
- Nombre del sitio: `static/text/brand.js`.
- Textos: `static/lang/*.js` (no trae español: crear `es-ES.js` y ponerlo por defecto).
- Logo: `static/images/unisex-logo.svg` / `.png`; favicons en `static/favicons`.
- Puerto de desarrollo: 8014 (`nuxt.config.js`). Se corre local (sin Docker) con Node 16.20.2 instalado con nvm-windows (Nuxt 2 / webpack 4 no funciona bien con Node 24, que sigue siendo el Node por defecto de la máquina). Ver `.nvmrc`.
