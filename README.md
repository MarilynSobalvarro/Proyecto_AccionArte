# AcciónArte — Sitio Web Institucional

Sitio web oficial de la **Asociación AcciónArte** (accionarte.org), organización costarricense que promueve el desarrollo humano y la educación a través del arte y la cultura desde 2007.

Proyecto desarrollado desde cero por un equipo de estudiantes de **Desarrollo Web — CETAV**, como entrega de cierre del programa.

## Stack técnico

- **Frontend:** HTML5, CSS3 y JavaScript vanilla (sin frameworks ni build tools)
- **Backend de contenido:** Drupal (headless) expuesto vía JSON:API
- **Formulario de contacto y blog:** PHP 8+
- **Hosting:** pendiente de configurar por el cliente (requiere PHP y HTTPS)

## Páginas

| Página | Archivo | Tipo |
|---|---|---|
| Inicio | `index.html` | Estática |
| Servicios | `servicios.html` | Estática |
| Nosotros | `nosotros.html` | Estática |
| ¿Cómo ayudar? | `como-ayudar.html` | Estática |
| Contacto | `contacto.html` | Estática (form con PHP) |
| Blog | `blog.php` / `blog-post.php` | Dinámica (Drupal JSON:API) |

## Idiomas

El sitio es **bilingüe**:

- **Español:** archivos en la raíz del repo
- **Inglés:** copia espejo en la carpeta [`/en/`](en/) con el mismo markup y los textos traducidos

## Cómo ejecutar localmente

El sitio no funciona abriendo `index.html` directamente en el navegador, porque depende de PHP. Levántalo con un servidor local con PHP:

```bash
# con PHP instalado
php -S localhost:8000
```

Luego abre `http://localhost:8000`. Ten en cuenta que el blog solo funcionará si el backend Drupal está activo y accesible.

## Estructura del proyecto

```
/
├── index.html / servicios.html / nosotros.html /
├── como-ayudar.html / contacto.html
├── blog.php / blog-post.php    → Blog (proxy a la API de Drupal)
├── enviar.php                  → Procesador del formulario de contacto
├── /en/                        → Espejo del sitio en inglés
├── /css/                       → Hojas de estilo (global + por página)
├── /js/                        → Scripts (menú, blog, formulario, carrusel)
├── /img/                       → Fotografías e imágenes
├── /svg/                       → Íconos y logos vectoriales
└── /animations/                → Animaciones Lottie del menú móvil
```

## Documentación

- 📘 **Manual completo** (uso + técnico): [`MANUAL.md`](MANUAL.md)

## Arquitectura (resumen)

Arquitectura **headless**: Drupal actúa como backend de contenido exclusivamente (expone `accionarte.org/cms/{es|en}/jsonapi/node/blog`), y el frontend es una aplicación estática independiente que lo consulta mediante PHP proxy (`blog.php`) y JavaScript.

El formulario de contacto (`contacto.html` → `contacto.js` → `enviar.php`) envía mensajes a `info@accionarte.org` con protección honeypot contra spam.

Detalles completos: capítulo 9 del manual.

## Equipo del proyecto

- **Marilyn Daniela Sobalvarro López** — Gerente de Proyecto
- **Donato Morera Mejías** — Líder Técnico
- **Nuria Ureña Rojas** — Documentación
- **Karla Fabiola Pérez Sánchez** — Aseguramiento de Calidad

**Cliente:** Asociación AcciónArte
**Duración:** 4 meses (2026)

## Notas para el cliente / próximo desarrollador

1. El **blog es la única sección administrable** (vía Drupal). El resto del contenido está en el código y requiere un desarrollador para modificarse.
2. Al lanzamiento, el enlace del blog puede ocultarse siguiendo el **capítulo 5 del manual**.
3. Requisitos mínimos del hosting: **PHP 8+, HTTPS y acceso saliente HTTPS** hacia el CMS. Ver capítulo 16 del manual.
4. No existe migración desde el sitio anterior (sin acceso administrativo); todo el contenido es nuevo.
