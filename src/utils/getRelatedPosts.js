/* Obtiene artículos relacionados mediante categorías y hashtags */

export function getRelatedPosts(currentPost, posts, limit = 5) {
    if (!currentPost) {
        return [];
    }

    const currentCategories = currentPost.categories || [];
    const currentTags = currentPost.tags || [];

    return posts
        .filter(
            (post) =>
                post.type === 'article' &&
                post.id !== currentPost.id
        )
        .map((post) => {
            const sharedCategories = (post.categories || []).filter(
                (category) => currentCategories.includes(category)
            );

            const sharedTags = (post.tags || []).filter(
                (tag) => currentTags.includes(tag)
            );

            const score =
                sharedCategories.length +
                sharedTags.length * 2;

            return {
                post,
                score,
            };
        })
        .filter((item) => item.score > 0)
        .sort(
            (a, b) =>
                b.score - a.score ||
                new Date(b.post.createdAt) - new Date(a.post.createdAt)
        )
        .slice(0, limit)
        .map((item) => item.post);
}