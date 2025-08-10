const domain = import.meta.env.WP_DOMAIN;
const apiUrl = `${domain}/wp-json/wp/v2`;

export const getPosts = async () => {
  const response = await fetch(`${apiUrl}/posts`);
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
};

export const getPostBySlug = async (slug: string) => {
  const response = await fetch(`${apiUrl}/posts?slug=${slug}`);
  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }
  const posts = await response.json();
  return posts.length > 0 ? posts[0] : null;
};

export const getCategories = async () => {
  const response = await fetch(`${apiUrl}/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  return response.json();
};

export const getPostsByCategory = async (categoryId: number) => {
  const response = await fetch(`${apiUrl}/posts?categories=${categoryId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch posts by category");
  }
  return response.json();
};
