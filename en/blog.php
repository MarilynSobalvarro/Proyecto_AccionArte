<?php
// Detect language from URL path
$lang = 'es';
if (strpos($_SERVER['REQUEST_URI'], '/en/') !== false) {
    $lang = 'en';
}

if (isset($_GET['feed']) && $_GET['feed'] === '1') {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');

    $id = $_GET['id'] ?? null;
    
    if ($id !== null && (!is_string($id) || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $id))) {
        http_response_code(400);
        $errorMsg = $lang === 'en' ? 'Invalid post identifier.' : 'Identificador de publicación inválido.';
        echo json_encode(['error' => $errorMsg]);
        exit;
    }

    $isCategories = isset($_GET['categories']) && $_GET['categories'] === 'true';

    $include = 'field_category,field_cover_picture.field_media_image,field_gallery.field_media_image,field_video';
    $url = 'https://accionarte.org/cms/' . $lang . '/jsonapi/node/blog' . ($id === null ? '' : '/' . $id)
        . '?include=' . rawurlencode($include);

    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['Accept: application/vnd.api+json'],
    ]);

    $body = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_HTTP_CODE);
    $error = curl_error($request);
    curl_close($request);

    if ($body === false || $status !== 200) {
        error_log('Blog API request failed: HTTP ' . $status . ' ' . $error);
        http_response_code($status === 404 ? 404 : 502);
        $errorMsg = $lang === 'en' 
            ? ($status === 404 ? 'Post not found.' : 'Could not fetch blog data.') 
            : ($status === 404 ? 'La publicación no existe.' : 'No se pudo consultar el API del blog.');
        echo json_encode(['error' => $errorMsg]);
        exit;
    }

    $payload = json_decode($body, true);
    if (!is_array($payload) || !isset($payload['data'])) {
        error_log('Blog API returned invalid JSON-API data.');
        http_response_code(502);
        $errorMsg = $lang === 'en' ? 'Invalid data from blog API.' : 'El API del blog devolvió datos inválidos.';
        echo json_encode(['error' => $errorMsg]);
        exit;
    }

    if ($isCategories) {
        $included = $payload['included'] ?? [];
        $categories = [];
        $seen = [];

        foreach ($included as $item) {
            if (isset($item['type']) && strpos($item['type'], 'taxonomy_term--categories') !== false) {
                $cid = $item['id'];
                if (!isset($seen[$cid])) {
                    $seen[$cid] = true;
                    $categories[] = [
                        'id' => $cid,
                        'name' => $item['attributes']['name'] ?? 'Sin categoría',
                        'slug' => $item['attributes']['field_category_slug'] ?? $item['attributes']['name'] ?? $cid
                    ];
                }
            }
        }

        echo json_encode([
            'data' => $categories,
            'meta' => ['count' => count($categories)]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    echo $body;
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AccionArte - Blog</title>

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
    <link rel="stylesheet" href="/css/modern-normalize.css">
    <link rel="stylesheet" href="/css/styles.css">
    <link rel="stylesheet" href="/css/blog.css">
</head>
<body>

    <!-- Header -->
    <header class="header">
        <div class="navbar">
            <a class="navbar__logo" href="/en/index.html">
                <img src="/svg/AccionArteLogo.svg" alt="AcciónArte Logo, go to home">
            </a>

            <nav class="navbar__menu">
                <a href="/en/index.html" class="font-dark">Home</a>
                <a href="/en/servicios.html" class="font-dark">Services</a>
                <a href="/en/nosotros.html" class="font-dark">About Us</a>
                <a href="/en/blog.php" class="font-dark">Blog</a>
                <a href="/en/como-ayudar.html" class="font-dark">How to Help?</a>
                <a href="/en/contacto.html" class="font-dark">Contact</a>
            </nav>

            <div class="navbar__controls">
                <div class="navbar__language">
                    <a href="/nosotros.html" class="button__language-es">Esp</a>
                    <a href="/en/nosotros.html" class="button__language-en selected">Eng</a>
                </div>

                <div class="navbar__actions">
                    <a href="/en/como-ayudar.html#donar" class="button__primary">Donate</a>
                    <a href="/en/como-ayudar.html#voluntariar" class="button__secondary">Volunteer</a>
                </div>
            </div>
        </div>

        <div class="mobile-navbar">
            <div class="mobile-navbar__bar bg-light">
                <button class="mobile-navbar__toggle" id="menu-animacion" onclick="menuDropdown()"></button>
                <a class="navbar__logo fade-element" href="/en/index.html" id="logo-mobile">
                    <img src="/svg/AccionArteLogo.svg" alt="AcciónArte Logo, go to home">
                </a>
                <a href="/en/como-ayudar.html#donar" class="mobile-navbar__action button__primary fade-element hidden" id="btn-donar">Donate</a>
            </div>

            <nav class="mobile-navbar__menu" id="menu-content">
                <a href="/en/index.html" class="font-dark">Home</a>
                <a href="/en/servicios.html" class="font-dark">Services</a>
                <a href="/en/nosotros.html" class="font-dark">About Us</a>
                <a href="/en/blog.php" class="font-dark">Blog</a>
                <a href="/en/como-ayudar.html" class="font-dark">How to Help?</a>
                <a href="/en/contacto.html" class="font-dark">Contact</a>

                <div class="navbar__language">
                    <a href="/blog.php" class="button__language-es">Esp</a>
                    <a href="/en/blog.php" class="button__language-en selected">Eng</a>
                </div>
            </nav>

            <div class="mobile-navbar__overlay"></div>
        </div>
    </header>

    <!-- Main -->
    <main class="main">
        <div class="main__title">
            <h1 class="headline-l">What do we do in AcciónArte?</h1>
        </div>
        <div class="main__content">
            <p>Explore our stories, reflections and updates on the transformative power of art in education. Join us in celebrating creativity and critical thinking through our latest publications.</p>
        </div>
    </main>

    <div class="blog">
        <aside class="blog__search">
            <div class="blog__search-container drop-shadow">
                <form class="search__form">
                    <input type="text" placeholder="Buscar">
                    <button class="button__primary">Search</button>
                </form>
                <div class="horizontal-line"></div>
                <p class="subheadline font-light">Categories</p>
                <div class="category-container">
                    <!-- Categories will be injected here by JS -->
                </div>
            </div>
            <img src="/svg/SearchDecoration.svg">
        </aside>

        <!-- Card Container -->
        <div class="blog__card-container" id="blog-cards" aria-live="polite">
            <p class="blog__status" role="status">Loading posts...</p>
        </div>
    </div>

    <!-- Footer CTA -->
    <section class="footer__cta">
        <h2 class="headline-s">What to know more?</h2>
        <a href="contacto.html" class="button__primary">Let's Talk</a>
    </section>

    <!-- Footer -->
    <footer class="footer bg-dark">
        <div class="footer__content">
            <div class="footer__social-media">
                <a class="footer__icon-bg" href="https://www.facebook.com/AsociacionAccionArte/" target="_blank">
                    <img class="footer__icon" src="/svg/FacebookLogo.svg" alt="AcciónArte Facebook">
                </a>

                <a class="footer__icon-bg" href="https://www.instagram.com/accionartecr/" target="_blank">
                    <img class="footer__icon" src="/svg/InstagramLogo.svg" alt="AcciónArte Instagram">
                </a>
                
                <!-- <a class="footer__icon-bg" href="#" target="_blank">
                    <img class="footer__icon" src="/svg/XLogo.svg" alt="AcciónArte X (formerly Twitter)">
                </a> -->
                
                <a class="footer__icon-bg" href="https://www.linkedin.com/company/asociacion-accionarte/home/" target="_blank">
                    <img class="footer__icon" src="/svg/LinkedinLogo.svg" alt="AcciónArte Linkedin">
                </a>
            </div>

            <div class="footer__copyright">
                <p class="font-light">Copyright 2026</p>
                <p class="font-light">Acción Arte. All rights reserved.</p>
            </div>
        </div>
    </footer>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
    <script src="/en/js/main.js"></script>
    <script src="/en/js/blog-api.js?v=6"></script>
    <script src="/en/js/blog.js?v=6"></script>
</body>
</html>