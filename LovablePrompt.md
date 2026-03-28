Usa las imágenes de referencia 
web application/stitch/projects/13293251636496457965/screens/7e3f6debe3a948a3aa635f4748a2402d
web application/stitch/projects/13293251636496457965/screens/70ca5d162e1945bebcaa866aec18179a

### Pomodoro Timer Pro - Aplicación Web Personalizable con Estética de Cómic/Videojuego

**Descripción General:**

Crea una aplicación web de Pomodoro Timer personalizable que cuenta con dos vistas principales: una Vista de Configuración (Panel de Control) y una Vista de Ejecución del Temporizador. El diseño debe mantener estrictamente la estética de **cómic, dibujo y UI de videojuego neobrutalista**, utilizando bordes negros gruesos (`border-4 border-black`), sombras sólidas y colores planos.

---

### Tecnologías y Uso:

Quiero que la aplicación se construya utilizando el siguiente stack tecnológico, con cada herramienta sirviendo a un propósito específico:

- **React:** Para la gestión del estado global (ciclos de temporizador, configuración del usuario, selección de tema/fuente) y la renderización de las dos vistas.
- **Tailwind CSS:** Para el estilizado de la interfaz, logrando la estética de cómic/videojuego y el diseño responsivo.
- **Framer Motion:** Para manejar las animaciones, específicamente para transiciones suaves de opacidad (cross-fade) al cambiar de temas y para el movimiento suave del carrusel de previsualizaciones.
- **Lucide React:** Para los iconos de control (reloj, auriculares, engranaje, flechas, etc.).

---

### Lógica y Funcionalidades Clave (Native Web APIs):

**1. Persistencia con LocalStorage (Método Timestamp de Finalización):**

- **Lógica Crítica:** Al iniciar el temporizador en la Vista 2, calcular un `targetTimestamp` (`Date.now() + minutes * 60000`) y guardarlo en `localStorage`. Al recargar la página, la aplicación debe calcular la diferencia entre `targetTimestamp` y `Date.now()` para retomar el conteo exacto.

**2. Formato de Pantalla:**

- El reloj debe mostrarse estrictamente con un espacio entre cada carácter, siguiendo el patrón `M M : S S` (ejemplo: `2 4 : 5 9`).

**3. Audio y Notificaciones (Native Web APIs):**

- **Web Audio API:** Sintetizar un tono de notificación armónico (campana o pitido de videojuego) cuando el temporizador llegue a cero, sin usar archivos de audio externos. El `AudioContext` debe activarse tras el primer clic del usuario.
- **Notification API:** Solicitar permisos de escritorio y disparar una notificación visual cuando finalice un ciclo.

---

### Detalles de la Vista 1: Panel de Configuración (Basado en `image_0.png`)

Esta vista es el panel de control inicial y debe estructurarse de la siguiente manera:

**Header:**

- Mantenlo igual a `image_0.png`: El texto "POMODORO TIMER PRO" sin el icono de engranaje a la derecha.

**Panel Central (Focus Session) - MODIFICADO:**

- **Título:** "FOCUS SESSION".
- **Temporizador:** Grande, digital, mostrando el tiempo actual (ej. 25:00 en formato `M M : S S`).
- **Barra de Progreso:** Mantener la barra de progreso.
- **Botones (CAMBIO CRÍTICO):** Elimina los botones "PAUSE" y "RESET". Solo debe haber un gran botón central que diga "START THE SESSION" (o similar), con el estilo de cómic. Al hacer clic, se cambia a la Vista 2.

**Paneles Inferiores (Configuration y Theme & Font) - MODIFICADOS:**

- **Configuration (Inferior Izquierda):** Perfecto. Mantener el icono de reloj, título, y los inputs editables para "STUDY TIME (MIN)" y "BREAK TIME (MIN)".
- **Theme & Font (Inferior Centro):**
  - **"Select Vibe" (CAMBIO CRÍTICO):** Reemplaza los botones de texto ("GHIBLI", "ANIME", "NATURE") con un **carrusel o galería deslizante de mini-previsualizaciones de imágenes** de los fondos reales (viñetas estilizadas de un escritorio de Ghibli, escena de anime, fogata, etc.). Deben ser seleccionables.
  - **"Typography" (CAMBIO CRÍTICO):** Reemplaza el botón de texto con una **caja desplegable (dropdown/select box)** que liste todas las fuentes de Google Fonts disponibles (`Patrick Hand`, `Cormorant Garamond`, `Outfit`, `Bangers`, `Amatic SC`, `Lato`). La default tiene que ser Patrick Hand.

**Paneles Derechos (Playlists y Daily Goal) - MODIFICADOS:**

- **Focus Playlists (Derecha Superior):** Excelente. Mantener el icono de auriculares, título, y los tres bloques de enlaces con iconos de flecha externa (LO-FI, GHIBLI PIANO, DEEP NATURE).
- **Daily Goal (Derecha Inferior):**
  - **Ilustración:** Mantener la ilustración del ratón estudiando.
  - **"Daily Goal" (CAMBIO):** Hacer el denominador ("8") personalizable (un pequeño input editable). El numerador ("4") se actualiza automáticamente.
  - **Cita y Progress Bar:** Mantener la progress bar. La cita motivacional debe ser personalizable (un input de texto o textarea editable), con un placeholder predeterminado.

---

### Detalles de la Vista 2: Ejecución del Pomodoro (Nueva)

Esta vista aparece cuando el usuario hace clic en "START THE SESSION" y debe estructurarse de la siguiente manera:

**Diseño General:**

- Header: Mismo header "POMODORO TIMER PRO".
- Fondo: El fondo de pantalla seleccionado (Ghibli, Anime, etc.) debe ser visible como un elemento de UI de fondo, utilizando la técnica `React.lazy` y `Suspense` para cargar las imágenes pesadas, mostrando un *placeholder* de carga estilizado.

**Centro-Medio:**

- El temporizador digital grande (formato `M M : S S`).

**Abajo-Centro (Barra Controladora):**

- Una barra horizontal con botones grandes y de estilo de cómic/videojuego: "START/PAUSE", "RESET", y "RETURN". El botón "RETURN" lleva al usuario de vuelta a la Vista 1 (Configuración).

**Centro-Izquierda:**

- Las secciones de "Daily Goal", la ilustración del ratón, la barra de progreso y la cita personalizada (de la Vista 1) se mueven aquí, en una columna vertical o un bloque bien integrado.

**Arriba del timer:**
- Debe de tener la etiqueta de DEEP WORK MODE y de BREAK TIME pero más visibles, aumenta el tamaño respecto al de la imagen. 

