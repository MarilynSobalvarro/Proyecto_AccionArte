const blogCards = document.getElementById('blog-cards');
const searchInput = document.querySelector('.search__form input');
const searchForm = document.querySelector('.search__form');


function showBlogStatus(message, isError = false) {
    blogCards.replaceChildren();
    const status = document.createElement('p');
    status.className = `blog__status${isError ? ' blog__status--error' : ''}`;
    status.setAttribute('role', isError ? 'alert' : 'status');
    status.textContent = message;
    blogCards.append(status);
}


function plainText(html) {
    const documentFragment = new DOMParser().parseFromString(html || '', 'text/html');
    return documentFragment.body.textContent.trim();
}


function addText(parent, tag, value, className) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    parent.append(element);
    return element;
}


function createBlogCard(item, included) {
    const attributes = item.attributes || {};
    const card = document.createElement('a');
    card.className = 'blog__card drop-shadow';
    card.href = `blog-post.php?id=${encodeURIComponent(item.id)}`;


    const cover = postImage(item, 'field_cover_picture', included);
    if (cover) {
        const image = document.createElement('img');
        image.src = cover.url;
        image.alt = cover.alt;
        image.loading = 'lazy';
        card.append(image);
    }


    const category = postCategory(item, included);
    if (category) addText(card, 'p', category);


    addText(card, 'h2', attributes.title || 'Sin título', 'paragraph-bold');
    const line = document.createElement('div');
    line.className = 'horizontal-line';
    card.append(line);


    const summary = plainText(attributes.field_short_description_en || attributes.body?.summary || attributes.body?.value || '');
    if (summary) addText(card, 'p', summary);


    const date = attributes.created && new Date(attributes.created);
    if (date && !Number.isNaN(date.getTime())) {
        const meta = document.createElement('div');
        meta.className = 'date-author';
        addText(meta, 'p', new Intl.DateTimeFormat('es-CR', {
            day: 'numeric', month: 'long', year: 'numeric'
        }).format(date));
        card.append(meta);
    }


    return card;
}


async function loadCategories() {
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
}


function filterPosts(posts, searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
        return posts;
    }

    const term = searchTerm.toLowerCase().trim();

    return posts.filter(item => {
        const attributes = item.attributes || {};
        const title = (attributes.title || '').toLowerCase();
        const summary = plainText(attributes.field_short_description_en || attributes.body?.summary || attributes.body?.value || '').toLowerCase();

        return title.includes(term) || summary.includes(term);
    });
}


function renderPosts(posts) {
    blogCards.replaceChildren();

    if (posts.length === 0) {
        showBlogStatus('No se encontraron publicaciones con ese término.');
        return;
    }

    // We need the included data for rendering, so we store it globally
    posts.forEach(item => {
        const card = createBlogCard(item, window.currentIncluded || []);
        blogCards.append(card);
    });
}


async function loadBlogCards() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const searchTerm = urlParams.get('search') || '';

        const payload = await fetchBlog(BLOG_API_URL);
        if (!Array.isArray(payload.data)) throw new Error('El API devolvió un formato inesperado.');

        window.currentIncluded = payload.included || [];

        if (payload.data.length === 0) {
            const omitted = Object.keys(payload.meta?.omitted?.links || {})
                .filter(key => key.startsWith('item--')).length;
            if (omitted > 0) {
                const label = omitted === 1 ? 'publicación' : 'publicaciones';
                showBlogStatus(`Drupal omitió ${omitted} ${label} por falta de permisos. Revisá que estén publicadas y sean visibles para visitantes.`, true);
            } else {
                showBlogStatus('No hay publicaciones disponibles por el momento.');
            }
            return;
        }

        // Filter posts if there's a search term
        const filteredPosts = filterPosts(payload.data, searchTerm);
        renderPosts(filteredPosts);

        // Set search input value if there's a search term
        if (searchInput && searchTerm) {
            searchInput.value = searchTerm;
        }

        await loadCategories();

    } catch (error) {
        console.error('Error al cargar las publicaciones:', error);
        const message = error instanceof TypeError
            ? 'No se pudieron cargar las publicaciones. Revisá la conexión e intentá de nuevo.'
            : `No se pudieron cargar las publicaciones. ${error.message}`;
        showBlogStatus(message, true);
    }
}


// Add search form event listener
if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchTerm = searchInput ? searchInput.value : '';
        const url = new URL(window.location);
        if (searchTerm.trim()) {
            url.searchParams.set('search', searchTerm.trim());
        } else {
            url.searchParams.delete('search');
        }
        window.history.pushState({}, '', url);
        loadBlogCards();
    });
}


// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    loadBlogCards();
});


loadBlogCards();