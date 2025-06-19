const domain = import.meta.env.WP_DOMAIN;
const apiUrl = `${domain}/wp-json/wp/v2`;

console.log(`[wp.ts] Conectando a WP_DOMAIN: ${domain}`);
console.log(`[wp.ts] URL de API completa: ${apiUrl}`);

export const getPageInfo = async (slug: string) => {
    const response = await fetch(`${apiUrl}/pages?slug=${slug}`);
    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }
    const [data] = await response.json();
    const { title: {rendered: title}, content: {rendered: content}} = data;
    return { title, content };
} 

export const getLatestPosts = async ({perPage = 10}: {perPage?: number} = {}) => {
    const response = await fetch(`${apiUrl}/posts?per_page=${perPage}&_embed`);
    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }
    const results = await response.json();
    if (!results.length) throw new Error('No posts found');

    return results.map((post: any) => {
        // Imagen destacada
        const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
        const image = featuredImage?.media_details?.sizes?.medium?.source_url || featuredImage?.source_url || "/placeholder.svg";

        // Categoría principal (nombre)
        const mainCategory = post._embedded?.['wp:term']?.[0]?.[0]?.name || "Sin categoría";

        // Autor (nombre)
        const author = post._embedded?.author?.[0]?.name || "Desconocido";
        console.log(post);
        return {
            id: post.id,
            title: post.title.rendered,
            excerpt: post.excerpt.rendered,
            content: post.content.rendered,
            date: post.date,
            slug: post.slug,
            image,
            category: mainCategory,
            author,
            views: post.views || 0,
        }
    });
}

export const getBreakingNews = async () => {
    const response = await fetch(`${apiUrl}/posts?per_page=5&urgent=true&_embed`);
    if (!response.ok) {
        throw new Error('Failed to fetch breaking news');
    }
    const results = await response.json();
    
    return results.map((post: any) => {
        const category = post._embedded?.['wp:term']?.[0]?.[0]?.name || "ÚLTIMA HORA";
        return `${category.toUpperCase()}: ${post.title.rendered}`;
    });
}

export const getArticleBySlug = async (slug: string) => {
    const response = await fetch(`${apiUrl}/posts?slug=${slug}&_embed`);
    if (!response.ok) {
        throw new Error('Failed to fetch article');
    }
    const [post] = await response.json();
    if (!post) throw new Error('Article not found');

    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
    const image = featuredImage?.media_details?.sizes?.medium?.source_url || featuredImage?.source_url || "/placeholder.svg";
    const mainCategory = post._embedded?.['wp:term']?.[0]?.[0]?.name || "Sin categoría";
    const author = post._embedded?.author?.[0]?.name || "Desconocido";
    return {
        id: post.id,
        title: post.title.rendered,
        excerpt: post.excerpt.rendered,
        content: post.content.rendered,
        date: post.date,
        slug: post.slug,
        image,
        category: mainCategory,
        author,
        views: post.views || 0,
    };
}

export const getPostsByCategorySlug = async (slug: string, page: number = 1) => {
    // 1. Obtener la categoría por slug
    const catRes = await fetch(`${apiUrl}/categories?slug=${slug}`);
    if (!catRes.ok) throw new Error('No se pudo obtener la categoría');
    const [cat] = await catRes.json();
    if (!cat) throw new Error('Categoría no encontrada');
    // 2. Obtener los posts de esa categoría con paginación
    const postsRes = await fetch(`${apiUrl}/posts?categories=${cat.id}&per_page=12&page=${page}&_embed`);
    if (!postsRes.ok) throw new Error('No se pudieron obtener los posts');
    const results = await postsRes.json();
    const totalPages = parseInt(postsRes.headers.get('X-WP-TotalPages') || '1', 10);
    const posts = results.map((post: any) => {
        const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
        const image = featuredImage?.media_details?.sizes?.medium?.source_url || featuredImage?.source_url || "/placeholder.svg";
        const mainCategory = post._embedded?.['wp:term']?.[0]?.[0]?.name || "Sin categoría";
        const author = post._embedded?.author?.[0]?.name || "Desconocido";
        return {
            id: post.id,
            title: post.title.rendered,
            excerpt: post.excerpt.rendered,
            content: post.content.rendered,
            date: post.date,
            slug: post.slug,
            image,
            category: mainCategory,
            author,
            views: post.views || 0,
        };
    });
    return { categoryName: cat.name, posts, totalPages };
}
