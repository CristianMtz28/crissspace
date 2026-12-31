/* Obteniendo excerpts de los artículos para colocar en los postcards */

export function getExcerpt(
    post,
    maxLength = 220,
    truncateCustomExcerpt = false,
    ellipsis = '…'
) {
    if (post.type === 'quock') {
        return post.content;
    }

    const customExcerpt = post.excerpt?.trim();

    if (customExcerpt && !truncateCustomExcerpt) {
        return post.excerpt;
    }

    const content = customExcerpt || (
        Array.isArray(post.content)
            ? post.content
                .filter((block) => block.type === 'paragraph')
                .map((block) => block.text)
                .join(' ')
            : post.content
    );

    if (content.length <= maxLength) {
        return content;
    }

    return content.slice(0, maxLength).trimEnd() + ellipsis;
}