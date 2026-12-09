<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Publicación | AcciónArte</title>

    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="svg/AcionArteIcon.svg">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <!-- Merriweather -->
    <link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&display=swap" rel="stylesheet">
    <!-- Lato-->
    <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet">
    
    <!-- Style -->
    <link rel="stylesheet" href="css/modern-normalize.css">
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="css/blog-post.css?v=2">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="navbar">
            <a class="navbar__logo" href="index.html">
                <img src="svg/AccionArteLogo.svg" alt="Logo AcciónArte, ir al inicio">
            </a>

            <nav class="navbar__menu">
                <a href="index.html" class="font-dark">Inicio</a>
                <a href="servicios.html" class="font-dark">Servicios</a>
                <a href="nosotros.html" class="font-dark">Nosotros</a>
                <a href="blog.php" class="font-dark">Blog</a>
                <a href="como-ayudar.html" class="font-dark">¿Cómo ayudar?</a>
                <a href="contacto.html" class="font-dark">Contacto</a>
            </nav>

            <div class="navbar__controls">
                <div class="navbar__language">
                    <a href="blog.php" class="button__language-es selected">Esp</a>
                    <a href="/en/blog.php" class="button__language-en">Eng</a>
                </div>

                <div class="navbar__actions">
                    <a href="como-ayudar.html#donar" class="button__primary">Donar</a>
                    <a href="como-ayudar.html#voluntariar" class="button__secondary">Voluntariado</a>
                </div>
            </div>
        </div>

        <div class="mobile-navbar">
            <div class="mobile-navbar__bar bg-light">
                <button class="mobile-navbar__toggle" id="menu-animacion" onclick="menuDropdown()"></button>
                <a class="navbar__logo fade-element" href="index.html" id="logo-mobile">
                    <img src="svg/AccionArteLogo.svg" alt="Logo AcciónArte, ir al inicio">
                </a>
                <a href="como-ayudar.html#donar" class="mobile-navbar__action button__primary fade-element hidden" id="btn-donar">Donar</a>
            </div>

            <nav class="mobile-navbar__menu" id="menu-content">
                <a href="index.html" class="font-dark">Inicio</a>
                <a href="servicios.html" class="font-dark">Servicios</a>
                <a href="nosotros.html" class="font-dark">Nosotros</a>
                <a href="blog.php" class="font-dark">Blog</a>
                <a href="como-ayudar.html" class="font-dark">¿Cómo ayudar?</a>
                <a href="contacto.html" class="font-dark">Contacto</a>

                <div class="navbar__language">
                    <a href="blog.php" class="button__language-es selected">Esp</a>
                    <a href="/en/blog.php" class="button__language-en">Eng</a>
                </div>
            </nav>

            <div class="mobile-navbar__overlay"></div>
        </div>
    </header>

    <!-- Cover -->
    <main class="cover" id="post-cover">
        <div class="cover-content">
            <h1 class="headline-l" id="post-title">Cargando publicación...</h1>
            <p id="post-category" hidden></p>
        </div>
    </main>

    <!-- Blog -->
    <div class="blog">
        <p id="post-status" role="status" hidden></p>
        <!-- Video -->
        <div class="blog__video-container" id="post-video" hidden>
        </div>
        <!-- Blog Text -->
        <div class="blog__text-container" id="post-body">
        </div>
        <!-- Carrousel -->
        <div class="blog__carousel" id="post-gallery" hidden>
            <div class="carousel-container">
                <div class="slideshow">
                    <div class="slideshow__slides" id="post-slides"></div>
                    <button class="slideshow-button slideshow-button--prev" id="btnPrev" aria-label="Anterior"><img src="svg/ArrowLeft.svg" alt="Flecha Izquierda"></button>
                    <button class="slideshow-button slideshow-button--next" id="btnNext" aria-label="Siguiente"><img src="svg/ArrowRight.svg" alt="Flecha Derecha"></button>
                    <div class="slideshow__indicator" id="indicator"></div>
                </div>
                <p class="count" id="counter"></p>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer bg-dark">
        <div class="footer__content">
            <div class="footer__social-media">
                <a class="footer__icon-bg" href="https://www.facebook.com/AsociacionAccionArte/" target="_blank">
                    <img class="footer__icon" src="svg/FacebookLogo.svg" alt="Facebook de AcciónArte">
                </a>

                <a class="footer__icon-bg" href="https://www.instagram.com/accionartecr/" target="_blank">
                    <img class="footer__icon" src="svg/InstagramLogo.svg" alt="Instagram de AcciónArte">
                </a>
                
                <!-- <a class="footer__icon-bg" href="#" target="_blank">
                    <img class="footer__icon" src="svg/XLogo.svg" alt="X de AcciónArte (antes Twitter)">
                </a> -->
                
                <a class="footer__icon-bg" href="https://www.linkedin.com/company/asociacion-accionarte/home/" target="_blank">
                    <img class="footer__icon" src="svg/LinkedinLogo.svg" alt="Linkedin de AcciónArte">
                </a>
            </div>

            <div class="footer__copyright">
                <p class="font-light">Copyright 2026</p>
                <p class="font-light">Acción Arte. Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
    <script src="js/main.js"></script>
    <script src="js/blog-api.js?v=2"></script>
    <script src="js/blog-post.js?v=3"></script>
</body>
</html>
