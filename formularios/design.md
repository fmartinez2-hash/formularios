# Sistema de Diseño - Aplicación Web

## 1. Paleta de Colores
- **Primario:** `#2563EB` (Botones principales, enlaces activos, foco)
- **Primario Hover:** `#1D4ED8`
- **Secundario:** `#0F172A` (Encabezados, textos principales)
- **Fondo General:** `#F8FAFC`
- **Fondo Superficie (Tarjetas/Formularios):** `#FFFFFF`
- **Texto Secundario / Placeholders:** `#64748B`
- **Bordes Neutros:** `#CBD5E1`
- **Estados Semánticos:**
  - Éxito: `#16A34A` (Fondo suave: `#F0FDF4`)
  - Error: `#DC2626` (Bordes inválidos, mensajes de validación, fondo suave: `#FEF2F2`)
  - Advertencia: `#D97706`

## 2. Tipografía y Jerarquía
- **Fuente Principal:** `'Inter', system-ui, -apple-system, sans-serif`
- **H1 (Títulos de formulario):** `1.75rem` (28px), peso `700`, line-height `1.2`
- **Subtítulos:** `0.9375rem` (15px), peso `400`, color `#64748B`
- **Labels:** `0.875rem` (14px), peso `600`, color `#0F172A`
- **Inputs / Cuerpo:** `1rem` (16px - evita zoom automático en iOS), peso `400`
- **Texto de ayuda / Error:** `0.8125rem` (13px), peso `500`

## 3. Espaciado, Bordes y Sombras
- **Contenedor Formulario:** `max-width: 520px` (registro) / `420px` (login), centrado, padding `2rem` (`1.5rem` en móvil).
- **Gap entre campos:** `1.15rem`
- **Border Radius:** `8px` para inputs y botones; `12px` para tarjetas contenedoras.
- **Sombra de tarjeta:** `0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 10px -2px rgba(15, 23, 42, 0.04)`

## 4. Componentes y Estados
- **Inputs:** Altura `44px`, borde `1px solid #CBD5E1`, padding horizontal `12px` (`42px` a la derecha si lleva icono de ojo, `38px` a la izquierda si lleva icono de campo).
  - *Focus:* Borde `#2563EB`, anillo exterior `0 0 0 3px rgba(37, 99, 235, 0.15)`.
  - *Error:* Borde `#DC2626`, fondo `#FEF2F2`.
  - *Disabled:* Fondo `#F1F5F9`, cursor `not-allowed`, opacidad `0.7`.
- **Botón Principal:** Ancho `100%`, altura `46px`, fondo `#2563EB`, texto blanco, peso `600`, transición `0.2s ease`.
- **Iconos:** Estilo lineal (*outline*), trazo `1.75px` (SVG inline).

## 5. Responsive (Mobile-First)
- Breakpoint principal en `640px`. Por debajo de `640px`, las filas de dos columnas (ej. Nombre + Apellidos) pasan a una sola columna (`grid-template-columns: 1fr`).
