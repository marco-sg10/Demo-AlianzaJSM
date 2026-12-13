# Lista de Imágenes a Preparar - Academia Alianza Lima SJM

## Imágenes de la Nueva Home (Rediseño)

### 1. Logo de la Academia
- **Ruta:** `/escudo-alianza.svg`
- **Formato:** SVG (vectorial)
- **Uso:** Navbar, NewsTicker
- **Notas:** Escudo oficial de Alianza Lima. Ya existe en el proyecto.

### 2. Imagen del Hero
- **Ruta:** `/placeholder-hero.jpg` → Reemplazar con imagen oficial
- **Dimensiones:** 1920x1080 px (mínimo)
- **Relación de aspecto:** 16:9
- **Formato:** WebP (prioridad) + AVIF (opcional) + JPG (fallback)
- **Contenido:** 3 jugadores de la academia con camiseta oficial, mirando a cámara, de pecho hacia arriba
- **Fondo:** Oscuro para asegurar legibilidad del texto
- **Optimización:** Carga prioritaria (loading="eager", fetchPriority="high")
- **srcset sugerido:**
  - 640w (móvil)
  - 1024w (tablet)
  - 1920w (escritorio)

### 3. Tarjeta de Acceso 1 - Fútbol en Alianza Lima
- **Ruta:** `/placeholder-tarjeta-1.jpg` → Reemplazar con imagen oficial
- **Dimensiones:** 640x360 px (mínimo)
- **Relación de aspecto:** 16:9
- **Formato:** WebP + JPG (fallback)
- **Contenido:** Imagen representativa de la academia general
- **Optimización:** Lazy loading
- **srcset sugerido:**
  - 480w (móvil)
  - 640w (escritorio)

### 4. Tarjeta de Acceso 2 - Sede San Juan de Miraflores
- **Ruta:** `/placeholder-tarjeta-2.jpg` → Reemplazar con imagen oficial
- **Dimensiones:** 640x360 px (mínimo)
- **Relación de aspecto:** 16:9
- **Formato:** WebP + JPG (fallback)
- **Contenido:** Imagen de la sede San Juan de Miraflores (instalaciones, campo, entrenamiento)
- **Optimización:** Lazy loading
- **srcset sugerido:**
  - 480w (móvil)
  - 640w (escritorio)

### 5. Tarjeta de Acceso 3 - Campus de Entrenamiento
- **Ruta:** `/placeholder-tarjeta-3.jpg` → Reemplazar con imagen oficial
- **Dimensiones:** 640x360 px (mínimo)
- **Relación de aspecto:** 16:9
- **Formato:** WebP + JPG (fallback)
- **Contenido:** Imagen de campus de entrenamiento (niños entrenando, profesores)
- **Optimización:** Lazy loading
- **srcset sugerido:**
  - 480w (móvil)
  - 640w (escritorio)

## Imágenes de Secciones Existentes (Mantener)

Las siguientes secciones ya existen en el proyecto y sus imágenes deben mantenerse o actualizarse según necesidad:

- Hero original (reemplazado por HeroNew)
- NuestraEsencia
- Programas
- RutaFormativa
- NuestraSede
- Categorias
- MatriculaVerano2027
- Uniformes
- Noticias
- ComoLlegar
- AcademyExperience (carrusel de fotos)
- ElJuegoSeSiente
- TuCaminoComienzaAqui
- Contacto
- Footer

## Notas de Optimización

1. **Formatos recomendados:**
   - WebP: Principal (mejor compresión)
   - AVIF: Opcional (mejor compresión que WebP)
   - JPG: Fallback para navegadores antiguos

2. **Compresión:**
   - Calidad: 80-85% (balance entre calidad y tamaño)
   - Usar herramientas como Squoosh, TinyPNG o ImageOptim

3. **Lazy Loading:**
   - Hero: loading="eager" (carga inmediata)
   - Tarjetas: loading="lazy" (carga diferida)

4. **srcset y sizes:**
   - Implementar para imágenes responsivas
   - Ayuda al navegador a elegir la imagen adecuada

5. **Aspect Ratio:**
   - Definir en CSS o HTML para evitar CLS (Cumulative Layout Shift)

## Rutas de Configuración

Las rutas de las imágenes se configuran en:
- `/src/config/siteConfig.ts` - Tarjetas de acceso y hero

Para actualizar las imágenes, editar este archivo con las nuevas rutas.
