const BLOG_API_URL = 'blog.php?feed=1';
const CATEGORIES_API_URL = 'blog.php?feed=1&categories=true';
const CMS_ORIGIN = 'https://accionarte.org';


function cmsUrl(path) {
    if (!path || typeof path !== 'string') return null;
    try {
        const url = new URL(path, CMS_ORIGIN);
        return url.origin === CMS_ORIGIN && url.protocol === 'https:' ? url.href : null;
    } catch {
        return null;
    }
}


function relatedResource(item, field, included) {
    const relation = item.relationships?.[field]?.data;
    if (!relation || Array.isArray(relation)) return null;
    return included.find(resource => resource.type === relation.type && resource.id === relation.id) || null;
}


function imageFromMedia(media, included) {
    if (!media) return null;
    const file = relatedResource(media, 'field_media_image', included);
    const url = cmsUrl(file?.attributes?.uri?.url);
    return url ? { url, alt: media.relationships?.field_media_image?.data?.meta?.alt || '' } : null;
}


function postImage(item, field, included) {
    return imageFromMedia(relatedResource(item, field, included), included);
}


function postCategory(item, included) {
    return relatedResource(item, 'field_category', included)?.attributes?.name || '';
}


async function fetchBlog(url) {
    const response = await fetch(url);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `El servidor respondió con HTTP ${response.status}.`);
    return payload;
}

async function fetchCategories() {
    try {
        const response = await fetch(CATEGORIES_API_URL);
        if (!response.ok) return [];
        const payload = await response.json();
        return Array.isArray(payload.data) ? payload.data : [];
    } catch (error) {
        console.error('Error al cargar categorías:', error);
        return [];
    }
}