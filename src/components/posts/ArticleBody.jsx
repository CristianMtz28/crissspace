import ImageLightbox from './ImageLightbox';

/* Renderización del contenido de los artículos */

function ArticleBody({ content }) {
    const bodyClass =
        'font-body mt-8 text-base leading-relaxed text-justify text-gray-800 dark:text-gray-200';

    /* Compatibilidad con contenido tradicional */
    if (typeof content === 'string') {
        return (
            <div className={`${bodyClass} whitespace-pre-wrap`}>
                {content.split('\n').map((line) => line.trim()).join('\n')}
            </div>
        );
    }

    /* Renderización de contenido estructurado */
    if (Array.isArray(content)) {
        return (
            <div className={`${bodyClass} flex flex-col gap-6`}>

                {content.map((block, index) => {
                    switch (block.type) {
                        case 'paragraph':
                            return (
                                <p
                                    key={index}
                                    className="whitespace-pre-wrap"
                                >
                                    {block.text}
                                </p>
                            );

                        case 'image':
                            return (
                                <figure key={index}>

                                    <ImageLightbox
                                        src={block.src}
                                        alt={block.alt || ''}
                                        className="mx-auto max-h-[600px] max-w-full rounded-lg object-contain"
                                    />

                                    {block.caption && (
                                        <figcaption className="mt-2 text-center text-xs text-gray-500 dark:text-[#AAA9A3]">
                                            {block.caption}
                                        </figcaption>
                                    )}

                                </figure>
                            );

                        default:
                            return null;
                    }
                })}

            </div>
        );
    }

    return null;
}

export default ArticleBody;