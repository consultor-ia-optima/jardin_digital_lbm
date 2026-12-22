# Manual de Procesos y Procedimientos: Conversión de Información a Experiencias Web mediante IA

Este documento establece el marco normativo, pedagógico y técnico para transformar informes, análisis y material educativo generado por Inteligencia Artificial en aplicaciones o páginas web interactivas aptas para su publicación en internet.

\---

## Parte I: Criterios para Mitigar y Minimizar Riesgos

Para evitar que el formato web degrade el rigor informativo o genere una falsa sensación de aprendizaje, se deben aplicar las siguientes reglas de control:

### 1\. Control del Sesgo de Autoridad y Alucinaciones

* **Regla de Trazabilidad Obligatoria:** Ningún dato estadístico, cita o afirmación crítica generada por la IA puede presentarse sin su fuente primaria verificada. Si el dato es una estimación o simulación, debe etiquetarse explícitamente como *"Escenario simulado"* o *"Dato ilustrativo"*.
* **Separación entre Hecho e Interpretación:** La interfaz debe distinguir visualmente (mediante etiquetas, tipografía o contenedores diferenciados) entre los datos objetivos extraídos de documentos fuente y las inferencias o resúmenes redactados por el modelo.
* **Bloqueo de Métricas Decorativas:** Se prohíbe el uso de contadores animados, porcentajes de impacto o gráficos de barras si no están respaldados por un conjunto de datos real y auditable.

### 2\. Prevención de la Ilusión de Competencia (Rigor Didáctico)

* **Fricción Cognitiva Deliberada:** Para evitar que el usuario confunda navegar con aprender, la página debe incluir puntos de pausa activa (preguntas de reflexión, predicción de resultados antes de mostrar un gráfico o micro-retos) en lugar de entregar todas las conclusiones de forma pasiva.
* **Síntesis con Profundidad Accesible:** Todo resumen visual debe enlazar directamente con la explicación conceptual completa. La simplificación visual sirve como puerta de entrada, nunca como reemplazo del argumento completo.

### 3\. Reducción de la Carga Cognitiva Extrínseca (Ruido Visual)

* **Principio de Coherencia (Multimedia):** Basado en la teoría del aprendizaje multimedia de Richard Mayer, se debe eliminar cualquier elemento decorativo (iconos genéricos redundantes, gradientes complejos, animaciones en bucle o fondos texturizados) que no aporte significado directo al contenido.
* **Límite de Densidad por Pantalla:** Cada sección visible (*viewport*) debe responder a una única pregunta o idea central, manteniendo al menos un $30%$ a $40%$ de espacio en blanco para facilitar el descanso visual.

### 4\. Mitigación de Fricción Técnica y Exclusión

* **Diseño Responsivo (*Mobile-First*):** Todo componente generado por IA (especialmente tablas comparativas y gráficos) debe adaptarse a pantallas de $360\\text{ px}$ de ancho sin requerir desplazamiento horizontal de toda la página.
* **Estándares de Accesibilidad (WCAG 2.1 AA):** El contraste mínimo entre texto y fondo debe ser de $4.5:1$ para texto normal y $3:1$ para texto grande. Ninguna información crítica puede transmitirse únicamente mediante el color.

\---

## Parte II: Criterios para Clarificar y Potenciar los Aspectos Positivos

Para maximizar la cercanía con el usuario, la claridad expositiva y la utilidad didáctica, la construcción web debe regirse por los siguientes criterios:

### 1\. Aplicación del Efecto Estética-Usabilidad

* **Jerarquía Tipográfica Estricta:** Establecer una escala clara (título principal, subtítulos de sección, cuerpo de texto con interlineado de $1.5$ a $1.6$ y ancho de línea máximo de $65$ a $75$ caracteres) que invite a la lectura fluida y reduzca la intimidación ante temas densos.
* **Escaneabilidad Estructural:** Transformar párrafos largos en bloques escaneables mediante encabezados descriptivos (que resuman la conclusión de la sección, no solo el tema), listas con negritas iniciales y tarjetas de conceptos clave.

### 2\. Divulgación Progresiva para Múltiples Perfiles

* **Arquitectura por Capas de Profundidad:**

  * *Nivel 1 (Ejecutivo / Introductorio):* Resumen ejecutivo, hallazgos principales y conclusión clave en los primeros $600\\text{ px}$ verticales.
  * *Nivel 2 (Analítico / Intermedio):* Gráficos comparativos, casos de uso y desarrollo argumental.
  * *Nivel 3 (Técnico / Avanzado):* Acordeones desplegables, pestañas de metodología, fórmulas matemáticas, glosarios y tablas de datos crudos.
* **Selectores de Perfil o Vista:** Cuando el informe esté dirigido a públicos muy distintos (ej. directivos vs. técnicos, o principiantes vs. expertos), incluir controles interactivos que permitan filtrar o resaltar la información relevante para cada rol.

### 3\. Codificación Dual y Aprendizaje Activo

* **Complementariedad Texto-Imagen:** Acompañar las explicaciones abstractas con diagramas de flujo, líneas de tiempo o mapas conceptuales generados en código limpio (SVG o HTML/CSS estructurado) que representen visualmente las relaciones descritas en el texto.
* **Exploración Manipulable:** Convertir variables estáticas en controles interactivos (deslizadores, selectores de escenarios o calculadoras simples) para que el usuario observe cómo cambia un resultado al modificar una condición.



