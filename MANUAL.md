# Manual del Sitio Web — Asociación AcciónArte

**Proyecto:** Rediseño del sitio web accionarte.org
**Equipo desarrollador:** Estudiantes CETAV (Desarrollo Web)
**Documento:** Manual de Usuario y Documentación Técnica (entregable de cierre de proyecto)
**Versión:** 1.0 — Borrador para revisión

---

## Índice

**Parte I — Guía de uso para el administrador del sitio (no técnica)**

1. Introducción y propósito de este manual
2. Descripción general del sitio
3. Cómo navega un visitante (lo que debes saber del sitio público)
4. Administración del blog en Drupal (paso a paso)
5. Ocultar o habilitar el blog
6. Tareas frecuentes y qué puede hacer solo vs. qué requiere apoyo técnico
7. Correo y mensajes del formulario de contacto
8. Soporte y mantenimiento

**Parte II — Documentación técnica**

9. Arquitectura general (Drupal headless + frontend estático)
10. Estructura del repositorio
11. Sistema bilingüe (ES/EN)
12. Formulario de contacto (PHP)
13. Blog: integración con la API de Drupal
14. Identidad visual implementada
15. Accesibilidad
16. Despliegue (deploy) del sitio
17. Mantenimiento técnico recomendado
18. Anexo: glosario

---

# PARTE I — GUÍA DE USO PARA EL ADMINISTRADOR

## 1. Introducción y propósito de este manual

Este manual fue creado para el equipo de la **Asociación AcciónArte** como parte de la entrega del nuevo sitio web. Su objetivo es que cualquier persona del equipo, **sin conocimientos técnicos**, pueda:

- Entender qué contiene el sitio y cómo está organizado.
- Crear y publicar entradas en el blog de forma autónoma.
- Saber qué cambios puede hacer sola y cuáles requieren ayuda de un desarrollador.

**Cómo leer este manual:** la Parte I es tu guía de trabajo diario. La Parte II es documentación técnica dirigida a un desarrollador o a la persona que gestione el hosting; puedes ignorarla, pero consérvala: será valiosa si en el futuro contratas soporte o cambias de proveedor.

**Material complementario:** existe un **video de capacitación** que muestra en pantalla, paso a paso, cómo crear una entrada del blog en Drupal. Este manual lo respalda por escrito para que puedas consultarlo en cualquier momento.

## 2. Descripción general del sitio

El sitio está compuesto por las siguientes páginas, accesibles desde el menú principal (visible en la parte superior de todas las páginas):

| Página | Archivo | Qué contiene |
|---|---|---|
| **Inicio** | `index.html` | Presentación de AcciónArte, cita de bienvenida, cifras de impacto (7.600 estudiantes, 256 docentes, 6 regiones, 45 escuelas), metodología, aliados institucionales y botones de Donar / Voluntariado. |
| **Servicios** | `servicios.html` | Audiencias a las que se dirigen (estudiantes, personas adultas mayores, empresas, instituciones) y los 5 programas: Piensa en Arte, Convivencias Culturales, Programa de Pensamiento Visual, Conversaciones en Inglés y Museos para Llevar. |
| **Nosotros** | `nosotros.html` | Historia de la asociación (desde 2007), misión, visión y equipo humano con biografías ampliables ("...ver más"). |
| **Blog** | `blog.php` | Publicaciones administrables. **Nota:** al lanzamiento esta sección estará oculta; ver capítulo 5. |
| **¿Cómo ayudar?** | `como-ayudar.html` | Opciones de donación y voluntariado, más preguntas frecuentes (FAQ). |
| **Contacto** | `contacto.html` | Formulario de contacto y correo info@accionarte.org. |

Elementos presentes en **todas** las páginas:

- **Menú de navegación** con los 6 botones anteriores.
- **Selector de idioma** (Esp / Eng) en la esquina superior.
- **Botones de acción** "Donar" y "Voluntariado" que llevan a la sección correspondiente de "¿Cómo ayudar?".
- **Pie de página** con enlaces a Facebook, Instagram y LinkedIn de AcciónArte.

En teléfonos y pantallas pequeñas el menú cambia a un **menú desplegable** (ícono animado en la esquina).

## 3. Cómo navega un visitante (lo que debes saber del sitio público)

- El sitio funciona en computadoras, tabletas y teléfonos (diseño responsivo).
- **Idiomas:** español es el idioma principal. El botón "Eng" lleva a la versión en inglés, que es un espejo del sitio con los mismos contenidos traducidos.
- El botón **"Donar"** lleva a la sección de donación, donde se indica escribir a info@accionarte.org (los métodos de pago exactos se definirán con el cliente; la sección está preparada para ampliarse).
- Las **preguntas frecuentes** de "¿Cómo ayudar?" se despliegan al hacer clic sobre cada pregunta.
- En "Nosotros", cada miembro del equipo tiene una tarjeta con botón "...ver más" que abre su biografía completa.

## 4. Administración del blog en Drupal (paso a paso)

El blog es la **única parte del sitio que puedes administrar tú**. Está construido sobre **Drupal**, un gestor de contenidos (CMS) al que accedes con tu usuario y contraseña en la dirección que te entregamos aparte (por seguridad, las credenciales no se incluyen en este documento).

### 4.1 Acceder al panel

1. Abre la dirección de administración de Drupal (entregada por separado).
2. Ingresa tu usuario y contraseña.
3. Verás el panel de administración (barra superior negra con opciones).

### 4.2 Crear una nueva entrada

1. En el menú superior, ve a **Contenido → Agregar contenido → Entrada de Blog**.
2. Completa los campos del formulario:

| Campo | Descripción | Recomendación |
|---|---|---|
| **Título** | Título de la publicación | Claro y breve; es lo primero que se ve en el blog. |
| **Categoría** | Clasifica la entrada (ej.: Casos de éxito, Noticias, Proyectos) | Usa las categorías existentes; crear muchas categorías dispersas dificulta la búsqueda. |
| **Descripción corta** | Resumen de 1-2 líneas | Aparece en la tarjeta de la entrada dentro del listado del blog. |
| **Descripción larga** | El contenido completo de la publicación | Es el cuerpo del artículo. Puedes dar formato: párrafos, negrita, cursiva, listas, citas y enlaces. Admite insertar imágenes dentro del texto. |
| **Imagen de portada** | Foto principal de la entrada | Aparece en la tarjeta y como fondo de cabecera de la publicación. Ideal: imagen horizontal (apaisada), buena calidad. |
| **Galería** | Conjunto de fotos adicionales (opcional) | Se muestran como carrusel deslizable dentro de la publicación. |
| **Video** | Enlace de YouTube o Vimeo (opcional) | Pega la dirección (URL) del video; el sitio lo muestra incrustado dentro de la entrada. |

3. Al terminar, haz clic en **Guardar**.

**Importante — versiones en español e inglés:** el sitio es bilingüe y el blog también. Cada entrada debe existir en ambos idiomas para que se vea correctamente en la versión en inglés. En Drupal, crea primero la entrada en español y luego usa la opción **Translate / Traducir** (pestaña sobre la entrada) para crear su versión en inglés con los mismos campos.

**Nota sobre las fotos:** por acuerdos éticos del proyecto, **no se deben publicar fotografías donde se vean rostros de menores**, salvo que exista permiso documentado del adulto responsable.

### 4.3 Publicar, editar o despublicar

- **Editar una entrada existente:** Contenido → busca la entrada → pestaña **Editar** → guarda los cambios.
- **Quitar una publicación sin borrarla:** en Editar, desmarca la opción **Publicado** y guarda. La entrada deja de verse en el sitio pero conserva todo su contenido.
- **Eliminar definitivamente:** opción Eliminar (borrado permanente — prefiere despublicar si dudas).
- **Cambios en categorías:** las categorías del listado lateral del blog se generan automáticamente a partir de las categorías asignadas a las entradas.

### 4.4 Reglas de oro

1. **Despublicado ≠ borrado:** si algo no se ve, primero revisa que la entrada esté marcada como "publicada".
2. **Todo contenido vive en Drupal, no en el sitio:** si publicas una entrada, aparece sola en el blog; no hace falta tocar el código.
3. **Todo lo demás es fijo:** textos, cifras, equipo, servicios y fotos de las demás páginas están grabados en el código del sitio. Cambiarlos requiere apoyo técnico (ver tabla del capítulo 6).

## 5. Ocultar o habilitar el blog

El cliente solicitó que el blog permanezca **oculto al lanzamiento** y se habilite más adelante, cuando el equipo disponga de tiempo para mantenerlo.

**Estado actual en la entrega:** el blog funciona completamente (Drupal operando, con 2 publicaciones de prueba), pero el enlace "Blog" sigue presente en los menús. Ocultarlo requiere un pequeño cambio de código descrito aquí para quien lo ejecute (capítulo técnico aplicable, procedimiento simple):

Para **ocultar** el enlace del blog, hay que quitar (o comentar) la línea `<a href="blog.php" class="font-dark">Blog</a>` en el menú de navegación de cada archivo `.html` del sitio — tanto en la versión de escritorio (`navbar__menu`) como en la móvil (`mobile-navbar__menu`) — en **todas las páginas en español** (raíz) y **en inglés** (carpeta `/en/`). No es necesario borrar los archivos `blog.php` ni `blog-post.php`: con quitar el enlace basta; la sección deja de ser accesible desde la navegación.

Para **habilitarlo en el futuro**, se vuelve a agregar esa misma línea en el mismo lugar.

Como este cambio toca varios archivos, se recomienda solicitarlo al equipo desarrollador o a un técnico la primera vez; la persona que haga el cambio una vez, sabrá revertirlo después.

## 6. Tareas frecuentes y qué puedes hacer solo

| Quiero... | ¿Puedo hacerlo solo? | Dónde / cómo |
|---|---|---|
| Publicar una entrada del blog | **Sí** | Drupal (capítulo 4) |
| Editar o corregir una entrada del blog | **Sí** | Drupal (capítulo 4) |
| Quitar una entrada del blog sin borrarla | **Sí** | Drupal: desmarcar "Publicado" |
| Subir fotos/videos a una entrada | **Sí** | Drupal: campos Imagen de portada, Galería y Video |
| Traducir una entrada al inglés | **Sí** | Drupal: pestaña "Traducir" de cada entrada |
| Cambiar los textos de Inicio, Servicios, Nosotros, ¿Cómo ayudar? o Contacto | No | Está en el código; requiere desarrollador |
| Cambiar cifras de impacto o aliados | No | Está en el código (`index.html`); requiere desarrollador |
| Agregar/quitar un miembro del equipo | No | Está en el código (`nosotros.html`); requiere desarrollador |
| Cambiar preguntas frecuentes | No | Está en el código (`como-ayudar.html`); requiere desarrollador |
| Cambiar fotos de los programas/servicios | No | Requiere desarrollador (archivos de imagen del servidor) |
| Cambiar el correo de contacto (info@accionarte.org) | No | Requiere desarrollador (está en el código del formulario) |
| Agregar un método de donación en línea | No | Requiere desarrollador; además hay que definir el proveedor de pagos |
| Ocultar o mostrar el enlace del Blog | No (simple pero técnico) | Ver capítulo 5 |

## 7. Correo y mensajes del formulario de contacto

- Cuando un visitante completa el formulario de Contacto, el mensaje llega automáticamente a **info@accionarte.org**, con el asunto "Nuevo mensaje de contacto - [nombre]".
- El correo del remitente queda en el mensaje, para responderle directamente.
- El formulario incluye protección básica contra robots y spam (campo trampa invisible); no es necesario hacer nada al respecto.
- Si dejan de llegar mensajes, lo primero es verificar con el proveedor de hosting que la función de envío de correos (correo PHP) esté activa (capítulo 17).

## 8. Soporte y mantenimiento

Durante la capacitación, el equipo desarrollador entrega:

1. Este manual (documento).
2. Video de capacitación del blog (Drupal).
3. Repositorio completo del código en GitHub.
4. Lineamientos de identidad visual (PDF) y mockup de diseño (Figma) — entregables independientes de este manual.

Para soporte posterior al cierre del proyecto, se recomienda: conservar el contacto del equipo, y en caso de contratar soporte externo, compartir la Parte II de este documento, que contiene toda la información técnica que un nuevo desarrollador necesita.

---

# PARTE II — DOCUMENTACIÓN TÉCNICA

## 9. Arquitectura general (Drupal headless + frontend estático)

El sitio sigue una arquitectura **headless**: Drupal actúa exclusivamente como backend de contenido (API), y el frontend es una aplicación estática independiente.

```
Visitante
   │
   ▼
Frontend estático (HTML/CSS/JS, servido por el hosting)
   │                       │
   │ (fetch JSON)          │ (POST)
   ▼                       ▼
Drupal JSON:API            enviar.php (PHP mail)
accionarte.org/cms/{lang}/jsonapi/node/blog
```

- **Frontend:** HTML5 + CSS3 + JavaScript vanilla, sin frameworks ni empaquetadores. Servidor: cualquier hosting con soporte **PHP 8+** (necesario para `blog.php` y `enviar.php`).
- **Backend de contenido:** Drupal con módulo JSON:API activo, expuesto en `https://accionarte.org/cms/{es|en}/jsonapi/node/blog`.
- **Único content type administrable:** `node/blog` con campos: `title`, `field_category` (taxonomía), `field_short_description`, `field_long_description` (WYSIWYG/HTML), `field_cover_picture` (media image), `field_gallery` (media images múltiple), `field_video` (media oEmbed YouTube/Vimeo).
- **Estático vs. dinámico:** Inicio, Servicios, Nosotros, ¿Cómo ayudar? y Contacto son páginas estáticas (contenido en el código). Blog y su detalle son las únicas páginas dinámicas.

## 10. Estructura del repositorio

```
/
├── index.html              Inicio (ES)
├── servicios.html          Servicios (ES)
├── nosotros.html           Nosotros (ES)
├── como-ayudar.html        Cómo ayudar (ES)
├── contacto.html           Contacto (ES)
├── blog.php                Listado del blog + proxy API (ES)
├── blog-post.php           Detalle de publicación (ES)
├── enviar.php              Procesador del formulario de contacto
├── /en/                    Espejo completo del sitio en inglés
│                             (mismos archivos, contenido traducido)
├── /css/
│   ├── modern-normalize.css  Reset de estilos (v3.0.1, MIT)
│   ├── styles.css            Estilos globales: variables, tipografía,
│   │                         botones, header/navbar, footer, partners
│   ├── inicio.css / servicios.css / nosotros.css /
│   ├── como-ayudar.css / contacto.css
│   └── blog.css / blog-post.css
├── /js/
│   ├── main.js             Menú móvil (animación Lottie + dropdown)
│   ├── blog-api.js         Utilidades de consumo de la API del blog
│   ├── blog.js             Listado del blog: tarjetas, búsqueda, filtro
│   ├── blog-post.js        Render de la publicación, galería, video
│   ├── contacto.js         Envío AJAX del formulario
│   ├── como-ayudar.js      Scroll suave a anclas (#donar, #voluntariar)
│   └── carrousel.js        Carrusel autónomo (5s, flechas, teclado)
├── /img/                   Fotografías (incl. partners/, services/, team/)
├── /svg/                   Logos e íconos vectoriales
└── /animations/            Animaciones Lottie (menú móvil)
```

**Dependencias externas:** Google Fonts (Merriweather, Lato), Lottie-Web 5.12.2 vía CDN (cdnjs). Ningún otro paquete ni build step.

## 11. Sistema bilingüe (ES/EN)

- **Español:** archivos en la raíz del sitio.
- **Inglés:** copia espejo dentro de `/en/`, con el mismo markup y los textos traducidos. Las rutas a recursos (imágenes, CSS, JS) apuntan a los mismos insumos.
- El **selector de idioma** del header enlaza cada página con su equivalente (`/paginA.html` ↔ `/en/pagina.html`), marcando el idioma activo con la clase `selected`.
- El blog detecta el idioma por la ruta: `blog.php` lee `$_SERVER['REQUEST_URI']`; si contiene `/en/`, consume la API de Drupal en `/cms/en/...` y muestra mensajes de error en inglés.
- **Mantenimiento:** cualquier cambio estructural en una página debe replicarse en su espejo de la otra carpeta. El contenido del blog se traduce dentro de Drupal (traducciones de nodo), no en el código.

## 12. Formulario de contacto (PHP)

Flujo: `contacto.html` → `contacto.js` intercepta el submit con AJAX (fetch POST) → `enviar.php`.

- **Validación:** HTML5 `required` + verificación en servidor de campos obligatorios (nombre, email, comentario).
- **Antispam (honeypot):** campo `website_url` oculto fuera de pantalla; si llega con valor, se descarta silenciosamente respondiendo HTTP 200 para no alertar al bot.
- **Envío:** función nativa `mail()` de PHP hacia `info@accionarte.org`; `Reply-To` apunta al remitente.
- **Respuesta:** `enviar.php` devuelve la cadena `success` o `error`; `contacto.js` muestra alerta al usuario y restaura el botón.

**Requisitos en hosting:** PHP con `mail()` habilitado (sendmail/postfix configurado). Si el hosting lo bloquea, migrar a una librería SMTP (PHPMailer) o a un servicio transaccional. Nota de mejora pendiente: `From:` con el correo del visitante puede marcar los mensajes como spam en algunos servidores; mantener `From:` fijo con `info@accionarte.org` (como está) es lo correcto.

## 13. Blog: integración con la API de Drupal

**Proxy PHP (`blog.php?feed=1`):** el navegador nunca habla directo con Drupal; `blog.php` actúa como intermediario:

- `GET blog.php?feed=1` → lista de publicaciones del idioma según ruta (`/cms/es/` o `/cms/en/`), con `include` de `field_category`, portada, galería y video.
- `GET blog.php?feed=1&id={uuid}` → una publicación, validando el formato UUID (rechaza IDs inválidos con HTTP 400).
- `GET blog.php?feed=1&categories=true` → lista deduplicada de categorías (taxonomía `categories`) con id, nombre y slug.
- Manejo de errores: timeout 15s (conexión 5s), HTTP 404 si la publicación no existe, HTTP 502 si Drupal falla o devuelve JSON inválido; registra en `error_log`.

**Render en el navegador:**

- `blog-api.js`: utilidades compartidas — construcción segura de URLs (solo HTTPS mismo origen), resolución de relaciones JSON:API, extracción de imágenes desde media.
- `blog.js` (listado): tarjetas con portada, categoría, título, resumen y fecha formateada `es-CR`; **búsqueda** por título/resumen vía parámetro `?search=` (con soporte de historial/back del navegador); si Drupal omite publicaciones por permisos, muestra aviso explícito ("Drupal omitió N publicaciones... revisar que estén publicadas").
- `blog-post.php` + `blog-post.js` (detalle): recibe `?id={uuid}`, muestra título, categoría, portada como fondo, cuerpo sanitizado, video incrustado y galería con carrusel.
  - **Sanitización (`safeArticleHtml`):** el HTML de la descripción larga se limpia permitiendo solo etiquetas seguras (P, H2-H4, UL/OL/LI, STRONG/EM/B/I, BLOCKQUOTE, A, IMG, BR). Scripts, iframes, estilos y SVG se eliminan; los enlaces e imágenes internos se validan contra el origen del CMS. Esto evita XSS desde el editor de contenido.
  - **Video:** acepta URLs de YouTube (incl. shorts), youtu.be y Vimeo numéricos; renderiza iframe `youtube-nocookie`/Vimeo player con atributos estándar.

## 14. Identidad visual implementada

Definida en variables CSS (`styles.css`):

| Elemento | Valor |
|---|---|
| Azul institucional primario | `#003099` |
| Azul oscuro (footer, fondos profundos) | `#001033` |
| Azul medio (texto énfasis, bordes) | `#002066` |
| Verde acento (líneas divisorias) | `#02B502` |
| Botón primario (Donar/Enviar) | Degradado `#FF7542 → #E50E16` |
| Fondo suave / placeholder | `#E8EBF2` / `#C4C4C4` |
| Focus accesible | `outline #FFD500` |
| Tipografía de títulos | **Merriweather** (700) |
| Tipografía de texto | **Lato** (400/600), ≥16px |

Escala de espaciado: 8/16/32/64 px; radios: 6/12/24 px. Breakpoints: **≤1300px** (menú hamburguesa Lottie) y **≤767px** (adaptaciones móviles). Los lineamientos formales de marca están en el PDF de identidad visual entregado aparte.

## 15. Accesibilidad

Cumplimiento orientado a los requisitos acordados (contraste AAA, tipografía ≥16px, navegación simple):

- Contraste alto: texto blanco sobre azules #003099/#001033; borders de FAQ y tarjetas con contraste fuerte.
- Enlaces y botones con `focus-visible` amarillo `#FFD500` (visible para teclado).
- Formulario con labels `sr-only` (lectores de pantalla), `autocomplete` semántico (given-name, family-name, email).
- Galería con botones `aria-label` ("Anterior", "Siguiente", "Ir a la imagen N"), controles de teclado (flechas) y contador "Imagen X de N".
- Regions ARIA: `role="status"` y `aria-live="polite"` para estados de carga/errores del blog; `role="alert"` en errores.
- Navegación por `<details>/<summary>` nativa en FAQ; modales nativos `<dialog>` en equipo.
- Imágenes con `alt` descriptivo (el alt de portadas/galería viene del campo alt de Drupal).

## 16. Despliegue (deploy) del sitio

Estado de entrega: **repositorio GitHub completo, sin desplegar**. AcciónArte ejecuta el despliegue. Requisitos mínimos del hosting:

1. **PHP 8+** (para `blog.php` y `enviar.php`) — obligatorio.
2. Hosting que permita peticiones **salientes HTTPS** (cURL) hacia `accionarte.org/cms` — obligatorio.
3. Función `mail()` habilitada (o sustituto SMTP) para el formulario.
4. SSL/HTTPS activo en el dominio.

Pasos generales:

1. Clonar o descargar el repositorio y subir todo el contenido (raíz + `/en/` + carpetas de recursos) a la carpeta pública del hosting (`public_html` o equivalente).
2. Configurar el DNS del dominio `accionarte.org` para apuntar al nuevo hosting (el dominio ya es propiedad del cliente y configurable).
3. Verificar: navegación completa en ES/EN, formulario de contacto (recibir correo de prueba), blog cargando (requiere que el CMS de Drupal esté operativo y accesible en `accionarte.org/cms`).
4. Si se decide ocultar el blog al lanzamiento: aplicar el procedimiento del capítulo 5 **antes** de publicar el DNS.

**Nota crítica:** el frontend depende de que el backend Drupal esté alojado y activo en `accionarte.org/cms`. Quien administre el hosting debe asegurar la coexistencia de ambos: sitio estático en la raíz y Drupal bajo `/cms`. Sin Drupal activo, el blog mostrará "No se pudo consultar el API" (el resto del sitio funciona igual).

## 17. Mantenimiento técnico recomendado

| Frecuencia | Tarea |
|---|---|
| Mensual | Actualizar núcleo y módulos de Drupal (seguridad); verificar que el certificado SSL esté vigente. |
| Trimestral | Probar el formulario de contacto (que los correos lleguen); revisar el error_log del hosting por fallos de `blog.php`. |
| Semestral | Verificar versión de PHP soportada por el hosting y compatibilidad del sitio; probar el sitio en navegadores actualizados. |
| Ante cambios de contenido | Replicar cualquier cambio estructural en ES y EN (capítulo 11). |
| Backups | Programar respaldo periódico del hosting (archivos) y de la base de datos de Drupal. El plan de backups detallado es parte de la Guía Técnica de mantenimiento acordada en el SOW. |

## 18. Anexo: glosario

- **CMS (Content Management System):** software para administrar contenidos de un sitio sin tocar código. El usado aquí es **Drupal**.
- **Headless:** arquitectura donde el CMS administra contenido pero no diseña las páginas; el frontend las consume como datos.
- **JSON:API:** formato estándar con el que Drupal expone su contenido por HTTP.
- **Content type / nodo:** tipo de contenido en Drupal (aquí: "Entrada de Blog").
- **Despublicar:** ocultar contenido del sitio sin eliminarlo.
- **Honeypot:** técnica antispam: campo falso que solo rellenan los robots.
- **Responsive:** diseño que se adapta a celular, tableta y computadora.
- **Deploy (despliegue):** poner el sitio en el servidor público.
- **UUID:** identificador único de cada publicación del blog (formato tipo `a1b2c3d4-...`).
- **Hosting:** servicio de servidor donde vive el sitio.
- **DNS:** sistema que apunta el dominio accionarte.org al servidor correcto.

---

*Fin del documento — Manual del Sitio Web AcciónArte v1.0*
