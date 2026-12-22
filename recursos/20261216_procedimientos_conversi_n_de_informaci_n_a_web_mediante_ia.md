## Manual de Procesos y Procedimientos (SOP)

A continuación se detalla el flujo operativo estándar dividido en seis bloques temáticos para llevar un contenido desde la ideación con IA hasta su publicación web.

### Bloque 1: Curaduría y Arquitectura de la Información (Pre-Prompting)

1. **P-1.1 Auditoría de Fuente:** Validar que el texto base o informe generado por la IA esté libre de errores factuales, redundancias y ambigüedades antes de solicitar código.
2. **P-1.2 Definición de Objetivo y Audiencia:** Documentar en dos líneas: (a) qué debe comprender o hacer el usuario al terminar de ver la página, y (b) cuál es su nivel de conocimiento previo.
3. **P-1.3 Mapeo de Estructura (Wireframe Textual):** Dividir el contenido en un máximo de $5$ a $7$ bloques temáticos secuenciales, asignando a cada bloque un formato de presentación óptimo (ej. Bloque 1: Hero con tesis central; Bloque 2: Comparativa en tarjetas; Bloque 3: Simulador interactivo).

### Bloque 2: Diseño Instruccional y Adaptación de Contenido

1. **P-2.1 Redacción de Microcopy:** Reescribir títulos genéricos (ej. *"Resultados"*) por títulos orientados al hallazgo (ej. *"La adopción digital redujo los tiempos operativos en un 40%"*).
2. **P-2.2 Implementación de Divulgación Progresiva:** Encapsular definiciones técnicas, notas al pie y detalles metodológicos dentro de componentes interactivos (`<details>`, pestañas o modales) para mantener limpia la lectura principal.
3. **P-2.3 Inserción de Anclas Didácticas:** Si el recurso tiene fines educativos, incorporar al final de cada bloque clave una sección breve de *"Idea clave para recordar"* o una pregunta de autocomprobación con retroalimentación inmediata.

### Bloque 3: Estándares Visuales e Interfaz de Usuario (UI)

1. **P-3.1 Sistema de Diseño Restringido:** Instruir a la IA para utilizar una paleta máxima de $3$ colores: un color neutro de fondo (claro u oscuro con alto contraste), un color principal para jerarquía y un único color de acento para elementos interactivos.
2. **P-3.2 Consistencia de Componentes:** Utilizar un mismo estilo de bordes, sombras y espaciados en toda la página. Evitar mezclar múltiples estilos visuales en una misma vista.
3. **P-3.3 Iconografía Funcional:** Limitar el uso de iconos a señales de navegación, alertas o categorización clara, asegurando que siempre acompañen a una etiqueta textual explícita.

### Bloque 4: Desarrollo de Interactividad y Visualización de Datos

1. **P-4.1 Selección Adecuada de Gráficos:**

   * Comparación entre categorías $\\rightarrow$ Gráfico de barras horizontales o verticales.
   * Evolución temporal $\\rightarrow$ Gráfico de líneas.
   * Proporciones (máximo $4$ categorías) $\\rightarrow$ Gráfico de anillo o barras apiladas.
   * Procesos o jerarquías $\\rightarrow$ Diagramas de flujo en SVG.
2. **P-4.2 Interactividad con Propósito:** Toda animación o transición debe durar entre $150\\text{ ms}$ y $300\\text{ ms}$ y servir para indicar cambio de estado (abrir un menú, actualizar un dato), nunca como distracción continua.
3. **P-4.3 Estados Vacíos y de Error:** Asegurar que los componentes interactivos (filtros, buscadores internos o calculadoras) muestren mensajes claros si el usuario selecciona una combinación sin resultados o ingresa valores fuera de rango.

### Bloque 5: Ingeniería Frontend, Accesibilidad y Rendimiento

1. **P-5.1 Semántica HTML5:** Exigir el uso estricto de etiquetas semánticas (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`) y una jerarquía lógica de encabezados (`<h1>` único, seguido de `<h2>` y `<h3>` sin saltar niveles).
2. **P-5.2 Accesibilidad por Teclado y Lectores de Pantalla:** Verificar que todos los botones, pestañas y acordeones sean navegables mediante la tecla `Tab` y cuenten con atributos `aria-expanded`, `aria-label` o `alt` descriptivos cuando corresponda.
3. **P-5.3 Optimización de Carga:** Minimizar dependencias externas pesadas. Preferir CSS nativo o frameworks ligeros, y asegurar que los scripts de visualización se carguen de forma asíncrona (`defer`) para no bloquear el renderizado inicial.

### Bloque 6: Auditoría de Calidad (QA) y Publicación en Internet

1. **P-6.1 Lista de Verificación Pre-Despliegue:**

   * \[ ] Todos los enlaces externos funcionan y abren de forma segura (`rel="noopener noreferrer"`).
   * \[ ] No existen errores de consola en el navegador al interactuar con todos los controles.
   * \[ ] La visualización es correcta en escritorio ($1280\\text{ px}$), tableta ($768\\text{ px}$) y móvil ($375\\text{ px}$).
2. **P-6.2 Metadatos y SEO Básico:** Incorporar en el `<head>` del documento las etiquetas `<title>`, `<meta name="description">`, `<meta name="viewport">` y etiquetas Open Graph (`og:title`, `og:description`) para que el enlace se previsualice correctamente al compartirse en redes sociales o mensajería.
3. **P-6.3 Transparencia y Gobernanza:** Incluir en el pie de página (`<footer>`) la fecha de actualización del informe, la autoría o entidad responsable de la curaduría y una nota de transparencia indicando el uso de herramientas de IA asistida en la elaboración y visualización del contenido.
4. **P-6.4 Despliegue y Control de Versiones:** Alojar el archivo en un servidor con certificado SSL activo (`HTTPS`) y mantener un historial de versiones para auditar cambios futuros en los datos o en la estructura.

