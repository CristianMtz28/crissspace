/* Obteniendo excerpts de los artículos para colocar en los postcards */

export function getExcerpt(post, maxLength = 220) {
    if (post.type === 'quock') {
        return post.content;
    }

    if (post.excerpt?.trim()) {
        return post.excerpt;
    }

    const content = Array.isArray(post.content)
        ? post.content
            .filter((block) => block.type === 'paragraph')
            .map((block) => block.text)
            .join(' ')
        : post.content;

    if (content.length <= maxLength) {
        return content;
    }

    return content.slice(0, maxLength).trimEnd() + '…';
}