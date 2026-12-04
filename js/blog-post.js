const postTitle = document.getElementById('post-title');
const postCategoryElement = document.getElementById('post-category');
const postBody = document.getElementById('post-body');
const postStatus = document.getElementById('post-status');


function showPostError(message) {
    postTitle.textContent = 'Publicación no disponible';
    postStatus.textContent = message;
    postStatus.hidden = false;
    postStatus.setAttribute('role', 'alert');
}


function safeArticleHtml(html) {
    const source = new DOMParser().parseFromString(html, 'text/html');
    const allowed = new Set(['P', 'BR', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'STRONG', 'EM', 'B', 'I', 'BLOCKQUOTE', 'A', 'IMG']);
    const output = document.createDocumentFragment();


    function copyNode(node, parent) {
        if (node.nodeType === Node.TEXT_NODE) {
            parent.append(document.createTextNode(node.textContent));
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE || ['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'SVG'].includes(node.tagName)) return;


        const destination = allowed.has(node.tagName) ? document.createElement(node.tagName.toLowerCase()) : parent;
        if (destination !== parent) {
            if (node.tagName === 'A') {
                try {
                    const href = node.getAttribute('href');
                    if (href) {
                        const url = new URL(href, CMS_ORIGIN);
                        if (['https:', 'http:'].includes(url.protocol)) destination.href = url.href;
                    }
                } catch { /* Se omite el enlace inválido. */ }
            }
            if (node.tagName === 'IMG') {
                const url = cmsUrl(node.getAttribute('src'));
                if (!url) return;
                destination.src = url;
                destination.alt = node.getAttribute('alt') || '';
                destination.loading = 'lazy';
            }
            parent.append(destination);
        }
        node.childNodes.forEach(child => copyNode(child, destination));
    }


    source.body.childNodes.forEach(node => copyNode(node, output));
    return output;
}


function videoEmbed(urlString) {
    try {
        const url = new URL(urlString);
        let id;
        if (url.hostname === 'youtu.be') id = url.pathname.slice(1);
        if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
            id = url.pathname.startsWith('/shorts/') ? url.pathname.split('/')[2] : url.searchParams.get('v');
        }
        if (id && /^[\w-]{11}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
        if (['vimeo.com', 'www.vimeo.com'].includes(url.hostname) && /^\/\d+$/.test(url.pathname)) {
            return `https://player.vimeo.com/video${url.pathname}`;
        }
    } catch { /* URL inválida. */ }
    return null;
}


function renderGallery(item, included) {
    const relations = item.relationships?.field_gallery?.data || [];
    const images = relations.map(relation => {
        const media = included.find(resource => resource.type === relation.type && resource.id === relation.id);
        return media ? imageFromMedia(media, included) : null;
    }).filter(Boolean);
    if (images.length === 0) return;


    const gallery = document.getElementById('post-gallery');
    const slides = document.getElementById('post-slides');
    const indicator = document.getElementById('indicator');
    const counter = document.getElementById('counter');
    let activeIndex = 0;


    const imageElements = images.map((image, index) => {
        const element = document.createElement('img');
        element.className = `slide${index === 0 ? ' active' : ''}`;
        element.src = image.url;
        element.alt = image.alt;
        element.loading = 'lazy';
        return element;
    });
    const dots = images.map((_, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `dot${index === 0 ? ' active' : ''}`;
        button.setAttribute('aria-label', `Ir a la imagen ${index + 1}`);
        button.addEventListener('click', () => showSlide(index));
        return button;
    });


    function showSlide(index) {
        activeIndex = (index + images.length) % images.length;
        imageElements.forEach((element, position) => element.classList.toggle('active', position === activeIndex));
        dots.forEach((element, position) => element.classList.toggle('active', position === activeIndex));
        counter.textContent = `Imagen ${activeIndex + 1} de ${images.length}`;
    }


    slides.replaceChildren(...imageElements);
    indicator.replaceChildren(...dots);
    document.getElementById('btnPrev').addEventListener('click', () => showSlide(activeIndex - 1));
    document.getElementById('btnNext').addEventListener('click', () => showSlide(activeIndex + 1));
    counter.textContent = `Imagen 1 de ${images.length}`;
    gallery.hidden = false;
}


async function loadPost() {
    const id = new URLSearchParams(location.search).get('id');
    if (!id || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) {
        showPostError('No se indicó una publicación válida. Volvé al blog y elegí una nota.');
        return;
    }


    try {
        const payload = await fetchBlog(`${BLOG_API_URL}&id=${encodeURIComponent(id)}`);
        const item = payload.data;
        if (!item || item.id !== id) throw new Error('La publicación no se encontró.');
        const included = payload.included || [];
        const attributes = item.attributes || {};


        postTitle.textContent = attributes.title || 'Sin título';
        document.title = `${postTitle.textContent} | AcciónArte`;
        const category = postCategory(item, included);
        if (category) {
            postCategoryElement.textContent = category;
            postCategoryElement.hidden = false;
        }


        const cover = postImage(item, 'field_cover_picture', included);
        if (cover) {
            document.getElementById('post-cover').style.backgroundImage =
                `linear-gradient(180deg, rgba(255, 255, 255, 0) 70%, white 100%), url("${cover.url}")`;
        }


        const description = attributes.field_long_description_en?.processed ||
            attributes.field_long_description_en?.value || attributes.body?.processed || attributes.body?.value || '';
        if (description) postBody.replaceChildren(safeArticleHtml(description));
        else postBody.textContent = attributes.field_short_description_en || '';


        const video = relatedResource(item, 'field_video', included);
        const embed = videoEmbed(video?.attributes?.field_media_oembed_video);
        if (embed) {
            const iframe = document.createElement('iframe');
            iframe.src = embed;
            iframe.title = video.attributes.name || 'Video de la publicación';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.allowFullscreen = true;
            document.getElementById('post-video').append(iframe);
            document.getElementById('post-video').hidden = false;
        }
        renderGallery(item, included);
    } catch (error) {
        console.error('Error al cargar la publicación:', error);
        showPostError(`No se pudo cargar la publicación. ${error.message}`);
    }
}

// Load categories on post page too
async function loadCategories() {
    try {
        const categories = await fetchCategories();
        const container = document.querySelector('.category-container');
        if (!container || !categories.length) return;

        container.innerHTML = '';

        categories.forEach(cat => {
            const a = document.createElement('a');
            a.href = `blog.php?category=${encodeURIComponent(cat.slug || cat.id)}`;
            a.className = 'paragraph font-light';
            a.textContent = cat.name;
            container.append(a);
        });
    } catch (e) {
        console.error('Error loading categories:', e);
    }
}


loadPost();
loadCategories();