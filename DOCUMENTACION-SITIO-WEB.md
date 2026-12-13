# Documentación del Sitio Web - Academia Alianza Lima SJM

## Estructura General del HomePage

El archivo `src/pages/HomePage.tsx` organiza 22 componentes en el siguiente orden:

1. TopBar
2. NavbarNew
3. HeroNew
4. TarjetaAcceso (3 tarjetas en grid)
5. Estadisticas
6. ComoEmpezar
7. NuestraSedeMapa
8. NewsTicker
9. NuestraEsencia
10. Programas
11. RutaFormativa
12. NuestraSede
13. Categorias
14. MatriculaVerano2027
15. Uniformes
16. Noticias
17. ComoLlegar
18. AcademyExperience
19. ElJuegoSeSiente
20. TuCaminoComienzaAqui
21. Contacto
22. CTAFinal
23. Footer
24. WhatsAppFloat

---

## 1. TopBar (`src/components/TopBar.tsx`)

**Ubicación:** Arriba del header (navbar)

**Propósito:** Barra de anuncio con información clave

**Estilos:**
- Altura: 36px fija
- Fondo: #0B3A8F (azul institucional)
- Texto: blanco, tamaño 12px (móvil) / 14px (desktop)
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)

**Contenido:**
- Matrícula verano 2027 · S/ 380 (icono CheckCircle)
- Uniforme y primer mes incluidos (icono CheckCircle) - oculto en móvil
- Campo La 10 · Vargas Machuca 211 (icono MapPin)

**Layout:**
- Flexbox centrado horizontalmente
- Gap: 24px (móvil) / 48px (desktop)

---

## 2. NavbarNew (`src/components/NavbarNew.tsx`)

**Ubicación:** Fixed top, debajo de TopBar

**Propósito:** Navegación principal del sitio

**Estilos:**
- Altura: 72px
- Fondo: #0A1230 (azul marino)
- Línea inferior: 1px de color #243061 (azul tenue)
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)

**Layout Desktop:**
- Logo (izquierda): Escudo h-10 + texto "Alianza Lima SJM" (24px, font-condensed)
- Menú principal (centro): Links con gap 32px
- Menú acciones (derecha): Links con gap 32px
- Botón CTA (derecha): "Clase de prueba" con borde blanco, hover invierte colores

**Layout Móvil:**
- Botón hamburguesa (h-10 w-10)
- Menú desplegable full-screen con fondo #0A1230
- Menú principal y acciones en columnas separadas

**Funcionalidades:**
- Dropdowns en hover (desktop) / click (móvil)
- Scroll detection para shadow
- Cierre con tecla Escape

---

## 3. HeroNew (`src/components/HeroNew.tsx`)

**Ubicación:** Debajo del navbar

**Propósito:** Sección principal de llamada a la acción

**Estilos:**
- Fondo: #0A1230 (azul marino)
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-20 (móvil) / py-24 (desktop)
- Altura: calc(100vh - 72px) mínimo, máximo 760px

**Layout Desktop (2 columnas):**
- Columna izquierda (texto): flex-1, alineado a izquierda
- Columna derecha (imagen): flex-1, aspect-ratio 4/5

**Layout Móvil:**
- Columna única, texto arriba, imagen abajo

**Contenido Columna Izquierda:**
- H1: "ALIANZA LIMA" (blanco) + "SJM" (azul claro #8FB4FF, más grande)
  - Fuente: Bebas Neue
  - Tamaño: clamp(3rem, 8vw, 7rem)
  - Line-height: 0.9
  - Text-shadow para legibilidad
- Subtítulo: "SEDE SAN JUAN DE MIRAFLORES"
  - Tamaño: clamp(14px, 2vw, 18px)
  - Letter-spacing: 0.2em
  - Color: #8FB4FF
- Párrafo: "Formamos futbolistas con técnica, disciplina y trabajo en equipo."
  - Tamaño: clamp(16px, 2vw, 20px)
  - Max-width: 46ch
  - Alineado a izquierda
- Botón CTA: "Agenda una clase de prueba"
  - Altura: 64px
  - Fondo: blanco
  - Texto: #0A1230
  - Hover: scale-105, shadow-xl
  - Icono ArrowRight animado
- Link secundario: "Ver sede" (subrayado)
- Mini datos (fila):
  - Uniforme y primer mes incluidos (CheckCircle)
  - Campo La 10 · Vargas Machuca 211 (MapPin)
  - Todas las categorías (Users)

**Contenido Columna Derecha:**
- Imagen: aspect-ratio 4/5
- Bordes: border border-[#243061]
- Sombra: shadow-2xl
- Object-position: center 20%
- Badge flotante: "Matrícula verano 2027 · S/ 380"
  - Fondo: blanco/95 con backdrop-blur
  - Posición: top-4 right-4

---

## 4. TarjetaAcceso (`src/components/TarjetaAcceso.tsx`)

**Ubicación:** Debajo del Hero

**Propósito:** Tarjetas de acceso rápido a secciones

**Estilos:**
- Fondo: #0A1230
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-14 (móvil) / py-20 (desktop)
- Grid: 3 columnas (desktop), 1 columna (móvil)
- Gap: 24px (gap-6)

**Diseño de Tarjeta:**
- Aspect-ratio: 4/3
- Bordes: rounded-[12px]
- Imagen: object-cover con hover scale-105 (500ms)
- Overlay degradado: linear-gradient(to top, rgba(10,18,48,0.85) 0%, rgba(10,18,48,0.4) 50%, rgba(10,18,48,0) 100%)
- Título: 22px, blanco, sobre el degradado
- "Ver más" con ArrowRight animado
- Hover: underline en título, flecha se mueve

---

## 5. Estadisticas (`src/components/Estadisticas.tsx`)

**Ubicación:** Debajo de las tarjetas

**Propósito:** Mostrar cifras clave de la academia

**Estilos:**
- Fondo: #0D1A40 (azul marino más claro)
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-14 (móvil) / py-20 (desktop)
- Grid: 4 columnas (desktop), 2 columnas (móvil)
- Gap: 32px (gap-8)

**Contenido:**
- 15+ Años de trayectoria
- 500+ Alumnos formados
- 12 Categorías
- 25 Entrenadores certificados

**Tipografía:**
- Números: Bebas Neue, clamp(2.5rem, 5vw, 4rem), color #8FB4FF
- Labels: 14px (móvil) / 16px (desktop), color white/80

---

## 6. ComoEmpezar (`src/components/ComoEmpezar.tsx`)

**Ubicación:** Debajo de Estadisticas

**Propósito:** Guía de 3 pasos para inscribirse

**Estilos:**
- Fondo: #0A1230
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-14 (móvil) / py-20 (desktop)
- Grid: 3 columnas (desktop), 1 columna (móvil)
- Gap: 32px (gap-8)

**Título:**
- "CÓMO EMPEZAR"
- Fuente: Bebas Neue, clamp(2rem, 4vw, 3rem)
- Color: #EEF3FF
- Centrado, mb-12

**Pasos:**
1. Agenda clase de prueba (icono Calendar)
2. Prueba con el equipo (icono Users)
3. Inscríbete (icono FileCheck)

**Diseño de paso:**
- Número grande de fondo: 80px, Bebas Neue, opacity-10
- Icono en círculo: w-16 h-16, bg-[#0B3A8F]
- Título: 20px, blanco, bold
- Descripción: white/70

---

## 7. NuestraSedeMapa (`src/components/NuestraSedeMapa.tsx`)

**Ubicación:** Debajo de ComoEmpezar

**Propósito:** Información de sede con mapa

**Estilos:**
- Fondo: #0D1A40
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-14 (móvil) / py-20 (desktop)
- Grid: 2 columnas (desktop), 1 columna (móvil)
- Gap: 48px (gap-12)

**Columna Izquierda (Info):**
- Título: "NUESTRA SEDE", Bebas Neue, clamp(2rem, 4vw, 3rem)
- Dirección (icono MapPin): Campo La 10 · Vargas Machuca 211
- Horarios (icono Clock): L-V 15:00-20:00, Sáb 08:00-14:00
- Contacto (icono Phone): +51 977 650 737
- Botón WhatsApp: bg-[#8FB4FF], hover blanco

**Columna Derecha (Mapa):**
- Aspect-ratio: video (16:9)
- Bordes: border border-[#243061], rounded-xl
- Google Maps embed

---

## 8. NewsTicker (`src/components/NewsTicker.tsx`)

**Ubicación:** Debajo de NuestraSedeMapa

**Propósito:** Ticker animado con información de la academia

**Estilos:**
- Fondo: blanco
- Borde superior: border-t-4 border-[#0B3A8F]
- Padding vertical: py-3
- Animación: marquee infinito

**Contenido (frases):**
- Academia oficial Alianza Lima
- Sede San Juan de Miraflores
- Matrícula Verano 2027
- Uniforme y primer mes incluidos
- Campo La 10 · Vargas Machuca 211
- Mensualidad
- Días de entrenamiento
- Metodología del club

**Tipografía:**
- Font-condensed, 14px (móvil) / 16px (desktop)
- Color: #082B63
- Uppercase, tracking-[0.16em]

---

## 9. NuestraEsencia (`src/components/NuestraEsencia.tsx`)

**Ubicación:** Debajo de NewsTicker

**Propósito:** Valores de la academia

**Estilos:**
- Fondo: blanco
- Contenedor: max-w-[1400px] con padding lateral 24px (móvil) / 48px (desktop)
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Número: "01 / NUESTRA ESENCIA"
- Título: "Más que fútbol, una forma de crecer"
  - Font-condensed, 36px (móvil) / 64px (desktop)
  - Color: #082B63
- Descripción: max-w-3xl, 18px (móvil) / 20px (desktop)

**Valores (3 columnas):**
1. Aprender jugando (icono Heart)
2. Crecer en equipo (icono Users)
3. Vivir el club (icono Trophy)

**Diseño de tarjeta:**
- Bordes: rounded-3xl
- Fondo: gradiente from-[#F5F7FA] to white
- Sombra: shadow-lg, hover shadow-2xl
- Icono: w-16 h-16, gradiente azul
- Título: 24px, font-condensed, #082B63
- Línea inferior: gradiente azul, hover scale-x-100

**Animaciones (Framer Motion):**
- Fade in + translateY al scroll
- Hover: y-8

**CTA:**
- "Conoce los programas"
- bg-[#064EAE], hover #082B63

---

## 10. Programas (`src/components/Programas.tsx`)

**Ubicación:** Debajo de NuestraEsencia

**Propósito:** Programas por edad y nivel

**Estilos:**
- Fondo: #F5F7FA
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Número: "02 / ENCUENTRA TU CAMINO"
- Título: "Fútbol para distintas edades y niveles"

**Programas (3 columnas):**
1. Categorías por Edad (1-17 años)
2. Matrícula Verano 2027 (todas las edades)
3. Entrenamiento Profesional (todas las edades)

**Diseño de tarjeta:**
- Badge de edad: bg-[#064EAE]/10, text-[#064EAE]
- Título: 24px, font-condensed
- Descripción: 16px, gray-600
- "Conocer más" con ArrowRight
- Línea inferior animada

---

## 11. RutaFormativa (`src/components/RutaFormativa.tsx`)

**Ubicación:** Debajo de Programas

**Propósito:** Ruta de formación hacia el club

**Estilos:**
- Fondo: blanco
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Número: "03 / RUTA FORMATIVA"
- Título: "De la academia al club"

**Etapas (4 columnas):**
1. Formación (icono Target)
2. Competencia (icono Trophy)
3. Observación (icono Eye)
4. Proyección (icono TrendingUp)

**Diseño de etapa:**
- Número grande: 80px, opacity-30
- Icono: w-12 h-12, gradiente azul
- Título: 20px, font-condensed
- Descripción: 14px, gray-600

**Bloque "Nuestros Formadores":**
- Fondo: #082B63
- Padding: p-10 (móvil) / p-12 (desktop)
- Bordes: rounded-3xl
- Texto blanco

---

## 12. NuestraSede (`src/components/NuestraSede.tsx`)

**Ubicación:** Debajo de RutaFormativa

**Nota:** Componente existente, no modificado en la segunda iteración

---

## 13. Categorias (`src/components/Categorias.tsx`)

**Ubicación:** Debajo de NuestraSede

**Propósito:** Buscador de categorías por año de nacimiento

**Estilos:**
- Fondo: #F5F7FA
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Título: "Categorías y horarios"
- Descripción con mensualidad

**Buscador:**
- Input de año de nacimiento (2007-2023)
- Botón buscar (icono Search)
- Resultado: verde si encontrado, rojo si no

**Grid de categorías:**
- Agrupadas por título (ej: "Categorías 2016-2014")
- 4 columnas (desktop), 2 columnas (móvil), 1 columna (sm)
- Badge de turno (mañana/tarde)
- Iconos: Calendar, Clock

---

## 14. MatriculaVerano2027 (`src/components/MatriculaVerano2027.tsx`)

**Ubicación:** Debajo de Categorias

**Propósito:** Información de matrícula con precios

**Estilos:**
- Fondo: gradiente from-[#F5F7FA] to white
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Layout (2 columnas):**
- Columna izquierda: Precios e incluye
- Columna derecha: Imagen del afiche

**Tarjetas de precio:**
- Matrícula: gradiente azul, blanco, incluye primer mes
- Mensualidad: borde gris, #064EAE

**Lista de incluye:**
- Primer mes de entrenamiento
- Uniforme completo
- Chaleco y bolsa
- Carnet y ficha
- Guías de alimentación y evaluación
- Evaluación médica

**Badge:** "Oferta limitada · Verano 2027"

---

## 15. Uniformes (`src/components/Uniformes.tsx`)

**Ubicación:** Debajo de MatriculaVerano2027

**Propósito:** Mostrar uniforme incluido

**Estilos:**
- Fondo: #F5F7FA
- Contenedor: max-w-[1200px]
- Padding vertical: py-14 (móvil) / py-24 (desktop)

**Layout (2 columnas):**
- Imagen del uniforme
- Lista de qué lleva el alumno

---

## 16. Noticias (`src/components/Noticias.tsx`)

**Ubicación:** Debajo de Uniformes

**Propósito:** Últimas publicaciones

**Estilos:**
- Fondo: blanco
- Contenedor: max-w-[1200px]
- Padding vertical: py-14 (móvil) / py-24 (desktop)

**Grid:** 3 columnas (desktop), 2 columnas (móvil)

**Tarjeta:**
- Imagen: aspect-[4/5]
- Etiqueta: bg-[#064EAE]
- Fecha: gray-500
- Título: font-condensed
- Modal al click para ver imagen completa

---

## 17. ComoLlegar (`src/components/ComoLlegar.tsx`)

**Ubicación:** Debajo de Noticias

**Propósito:** Mapa y dirección

**Estilos:**
- Fondo: #F5F7FA
- Contenedor: max-w-[1200px]
- Padding vertical: py-14 (móvil) / py-24 (desktop)

**Layout (2 columnas):**
- Dirección con icono MapPin
- Botón "Abrir en Google Maps"
- Mapa embed

---

## 18. AcademyExperience (`src/components/AcademyExperience.tsx`)

**Ubicación:** Debajo de ComoLlegar

**Propósito:** Video y galería de fotos

**Estilos:**
- Fondo: #F5F7FA
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Número: "05 / VIVE LA EXPERIENCIA"
- Título: "Vive la experiencia Alianza"

**Componentes:**
- AcademyVideo: Video institucional
- AcademyPhotoCarousel: Carrusel de fotos

---

## 19. ElJuegoSeSiente (`src/components/ElJuegoSeSiente.tsx`)

**Ubicación:** Debajo de AcademyExperience

**Propósito:** Sección de impacto visual

**Estilos:**
- Fondo: #082B63
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Contenido:**
- Número: "05 / VIVE LA ACADEMIA"
- Título: "El juego se siente"
  - Font-condensed, 48px (móvil) / 80px (desktop)
  - Blanco
- CTA: "Inscríbete aquí"
  - bg-[#064EAE], hover blanco

---

## 20. TuCaminoComienzaAqui (`src/components/TuCaminoComienzaAqui.tsx`)

**Ubicación:** Debajo de ElJuegoSeSiente

**Propósito:** Pre-registro oficial

**Estilos:**
- Fondo: blanco
- Contenedor: max-w-[1400px]
- Padding vertical: py-20 (móvil) / py-32 (desktop)

**Header:**
- Número: "06 / PRE-REGISTRO OFICIAL"
- Título: "Tu camino comienza aquí"

**Programas (2 columnas, max-w-4xl):**
1. Academia Regular
2. Matrícula Verano

**Diseño de tarjeta:**
- Fondo: #F5F7FA
- Título: 24px, font-condensed
- "Inscríbete aquí" con ArrowRight

---

## 21. Contacto (`src/components/Contacto.tsx`)

**Ubicación:** Debajo de TuCaminoComienzaAqui

**Propósito:** Formulario de contacto

**Estilos:**
- Fondo: blanco
- Contenedor: max-w-[1200px]
- Padding vertical: py-[56px] (móvil) / py-[96px] (desktop)

**Layout (2 columnas):**
- Información de contacto
- Formulario

**Información:**
- WhatsApp (icono MessageCircle, verde)
- Teléfonos (icono Phone, azul)
- Horario de atención (fondo #082B63)

**Formulario:**
- Nombre completo
- Email
- Teléfono
- Mensaje
- Botón enviar (bg-[#064EAE])

**Estado de éxito:**
- Mensaje de confirmación verde

---

## 22. CTAFinal (`src/components/CTAFinal.tsx`)

**Ubicación:** Antes del Footer

**Propósito:** CTA final de conversión

**Estilos:**
- Fondo: imagen con overlay azul
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-14 (móvil) / py-20 (desktop)
- Overlay: linear-gradient(135deg, rgba(10,18,48,0.95) 0%, rgba(11,58,143,0.85) 100%)

**Contenido:**
- Título: "¿Listo para empezar?"
  - Bebas Neue, clamp(2.5rem, 6vw, 4.5rem)
  - Blanco
- Descripción: 20px (móvil) / 24px (desktop), white/90
- Botón CTA: "Agenda tu clase de prueba"
  - 64px altura
  - Blanco, texto #0A1230
  - Hover: scale-105, shadow-xl

---

## 23. Footer (`src/components/Footer.tsx`)

**Ubicación:** Final de la página

**Propósito:** Información del sitio y enlaces

**Estilos:**
- Fondo: #082B63
- Contenedor: max-w-[1320px] con padding lateral 32px (px-8)
- Padding vertical: py-16

**Layout (4 columnas):**
1. Logo y descripción
   - Escudo h-12
   - "Alianza Lima SJM" (20px, font-condensed)
   - "Academia de Fútbol" (12px)
   - Descripción: 14px, white/70

2. Sede
   - Icono MapPin (#8FB4FF)
   - Dirección desde data/sede

3. Informes
   - Teléfonos con icono Phone (#8FB4FF)
   - Email con icono Mail (#8FB4FF)

4. Enlaces
   - Categorías
   - Matrícula 2027
   - Noticias
   - Administración
   - Redes sociales (3 iconos ExternalLink)

**Copyright:**
- Borde superior: border-white/20
- Texto: 14px, white/70

---

## 24. WhatsAppFloat (`src/components/WhatsAppFloat.tsx`)

**Ubicación:** Fixed bottom-right

**Propósito:** Botón flotante de WhatsApp

**Estilos:**
- Posición: fixed bottom-6 right-6
- Tamaño: h-14 w-14
- Fondo: #25D366 (verde WhatsApp)
- Hover: scale-110, #128C7E
- Z-index: 50
- Safe-area insets para móvil

**Icono:**
- SVG inline de WhatsApp
- Tamaño: 28px

**Link:**
- mensajeWhatsapp con texto predefinido

---

## Sistema de Diseño Global

### Colores Institucionales (CSS Variables)
```css
--bg-hero: #0A1230 (azul marino oscuro)
--azul-marino: #0A1230
--azul-alianza: #0B3A8F
--azul-claro: #8FB4FF
--blanco: #FFFFFF
--gris-borde: rgba(255, 255, 255, 0.18)
```

### Fuentes
- **Bebas Neue:** Títulos display (H1, estadísticas, números grandes)
- **Barlow Condensed:** Títulos secundarios, subtítulos
- **Barlow:** Cuerpo de texto

### Contenedor Único
- **max-w-[1320px]** para todas las secciones nuevas
- **padding lateral 32px** (px-8)
- Alineación consistente de bordes izquierdo y derecho

### Sistema de Espaciado
- **Desktop:** py-20 (80px)
- **Móvil:** py-14 (56px)
- Alternancia de fondos: #0A1230 y #0D1A40

### Animaciones
- Framer Motion para fade + translateY al scroll
- Hover effects: scale, shadow, translate
- Transiciones suaves (300-500ms)

### Responsive Breakpoints
- **390px:** Móvil pequeño
- **768px:** Tablet
- **1024px:** Desktop pequeño
- **1440px:** Desktop grande

---

## Archivos de Configuración

### `src/config/siteConfig.ts`
- Configuración de menús (menuPrincipal, menuAcciones)
- Configuración de tarjetas de acceso (tarjetasAcceso)
- Configuración del hero (heroConfig)

### `src/data/sede.ts`
- Datos de la sede (dirección, referencia, distrito)
- Teléfonos
- Matrícula y mensualidad
- Días de entrenamiento
- Links de mapa

### `src/data/categorias.ts`
- Datos de categorías por año
- Función buscarCategoriaPorAnio
- Grupos de horario

### `src/data/noticias.ts`
- Array de noticias con imagen, etiqueta, fecha, título, resumen

---

## Tecnologías

- **React + TypeScript**
- **Vite** (build tool)
- **TailwindCSS** (estilos)
- **Framer Motion** (animaciones)
- **Lucide React** (iconos)
- **React Router** (navegación)

---

## Rutas

- `/` - HomePage
- `/admin` - Administración (enlace en footer)
- Anclas: #categorias, #matricula-verano, #noticias, #contacto, #sede
