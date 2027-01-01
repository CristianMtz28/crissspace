
import { Link } from 'react-router-dom';
import { categories as categoryList } from '../../data/categories';
import { slugify } from '../../utils/slugify';
import YouTubeCover from './YouTubeCover';
import useContentWarning from '../../hooks/useContentWarning';
import ContentWarning from './ContentWarning';

function PostCard({
    postId,
    title,
    content,
    mobileContent = content,
    slug,
    date,
    time,
    categories = [],
    tags = [],
    cover = null,
    type = 'article',
    showCategories = true,
    contentWarning = null,
}) {

    const { isRevealed, revealPost, hidePost } = useContentWarning();

    const isContentHidden =
        Boolean(contentWarning?.enabled) && !isRevealed(postId);

    const hasCover = Boolean(cover?.src && cover?.showInFeed);

    const isSideCover =
        hasCover &&
        cover.layout === 'side';

    const isSideVideo =
        isSideCover &&
        (cover.type === 'video' || cover.type === 'youtube');

    const hasLabels =
        (showCategories && categories.length > 0) ||
        tags.length > 0;

    /* Validar si el contenido está bloqueado antes de renderizar el post */
    if (isContentHidden) {
        return (
            <article className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-[#39372F] dark:bg-[#1C1D1C]">

                {type === 'article' && title && (
                    <h2 className="px-5 pt-5 text-2xl font-bold leading-tight tracking-tight">
                        {title}
                    </h2>
                )}

                <div
                    className={
                        type === 'article'
                            ? 'mx-5 my-4 rounded-lg border border-gray-200 bg-gray-50 dark:border-[#39372F] dark:bg-[#151615]'
                            : ''
                    }
                >
                    <ContentWarning
                        warning={contentWarning}
                        onReveal={() => revealPost(postId)}
                    />
                </div>

                <p className="px-5 pb-5 text-xs text-gray-500 dark:text-[#AAA9A3]">
                    {date} · {time}
                </p>

            </article>
        );
    }

    return (
        <article
            className={`relative overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-[#39372F] dark:bg-[#1C1D1C] ${
                isSideVideo
                    ? 'grid grid-cols-1 p-4 sm:flex sm:gap-4 sm:items-center'
                    : isSideCover
                        ? 'flex flex-col gap-4 p-4 sm:flex-row sm:items-center'
                        : ''
            } ${
                type === 'article'
                    ? 'post-card-interactive cursor-pointer'
                    : ''
            }`}
        >

            {/* Portada horizontal */}
            {hasCover && cover.type === 'image' && cover.layout === 'banner' && (
                <img
                    src={cover.src}
                    alt={`Portada de ${title}`}
                    className="h-64 w-full object-cover object-center"
                />
            )}

            {/* Videos MP4 */}
            {hasCover && cover.type === 'video' && (
                <video
                    src={cover.src}
                    poster={cover.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className={`relative z-20 w-full bg-black object-contain ${
                        isSideCover
                            ? 'order-2 mt-5 h-auto rounded sm:order-none sm:mt-0 sm:aspect-[9/16] sm:w-[28%] sm:shrink-0'
                            : 'aspect-video'
                    }`}
                />
            )}

            {/* Portada vertical para escritorio */}
            {isSideCover && cover.type === 'image' && (
                <img
                    src={cover.src}
                    alt={`Portada de ${title}`}
                    className="hidden rounded sm:block sm:aspect-[3/4] sm:w-[28%] sm:shrink-0 sm:object-cover"
                />
            )}

            {/* Portada de YouTube */}
            {hasCover && cover.type === 'youtube' && (
                <YouTubeCover
                    src={cover.src}
                    title={title}
                    layout={cover.layout}
                />
            )}

            <div
                className={`min-w-0 flex-1 ${
                    isSideVideo
                        ? 'contents sm:block sm:p-5'
                        : isSideCover
                            ? 'p-0 sm:p-5'
                            : 'p-4 sm:p-5'
                }`}
            >

                {/* Identificador de Quock */}
                {type === 'quock' && (
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-widest text-[#8B6A32] dark:text-[#DDBC7C]">
                        <span
                            className="font-serif text-2xl leading-none"
                            aria-hidden="true"
                        >
                            “
                        </span>
                        <span>QUOCK</span>
                    </div>
                )}

                {/* Título del artículo */}
                {type === 'article' && title && (
                    <h2 className={`text-2xl font-bold leading-tight tracking-tight ${
                        isSideVideo ? 'order-1' : ''
                    }`}>
                        <Link
                            to={`/blog/${slug}`}
                            className="after:absolute after:inset-0 after:z-10"
                        >
                            <span className="post-title-highlight">
                                {title}
                            </span>
                        </Link>
                    </h2>
                )}

                {/* Portada vertical para dispositivos móviles */}
                {isSideCover && cover.type === 'image' && (
                    <img
                        src={cover.src}
                        alt={`Portada de ${title}`}
                        className="mt-5 h-auto w-full rounded object-contain sm:hidden"
                    />
                )}

                {/* Contenido o excerpt de la publicación */}
                <p
                    className={`${
                        type === 'quock'
                            ? 'font-body text-base leading-relaxed text-gray-800 dark:text-gray-100 whitespace-pre-wrap'
                            : 'font-body text-sm leading-relaxed text-gray-600 dark:text-gray-300 text-justify'
                    } ${type !== 'quock' ? (isSideCover ? 'mt-5 sm:mt-3' : 'mt-3') : ''} ${isSideVideo ? 'order-3' : ''}`}
                >
                    {type === 'quock' ? (
                        content
                    ) : (
                        <>
                            <span className="sm:hidden">
                                {mobileContent}
                            </span>

                            <span className="hidden sm:inline">
                                {content}
                            </span>
                        </>
                    )}
                </p>

                {/* Categorías y hashtags */}
                {hasLabels && (
                    <div className={`flex flex-col gap-2 ${
                        isSideVideo ? 'order-4 mt-5 sm:mt-3' : 'mt-3'
                    }`}>

                        {showCategories && categories.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                                {categories.map((category) => {
                                    const categoryData = categoryList.find(
                                        (item) => item.name === category
                                    );

                                    const categoryClass = `rounded-full px-3 py-1 text-xs font-medium ${
                                        categoryData?.colorClass ??
                                        'bg-[#F5EFE3] text-[#8B6A32] dark:bg-[#29271F] dark:text-[#DDBC7C]'
                                    }`;

                                    if (!categoryData) {
                                        return (
                                            <span key={category} className={categoryClass}>
                                                {category}
                                            </span>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={category}
                                            to={categoryData.path}
                                            className={`relative z-20 ${categoryClass} transition-opacity duration-200 hover:opacity-70`}
                                        >
                                            {category}
                                        </Link>
                                    );
                                })}
                            </div>
                        )}

                        {tags.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                                {tags.map((tag) => (
                                    <Link
                                        key={`tag-${tag}`}
                                        to={`/tag/${slugify(tag)}`}
                                        className="relative z-20 text-xs text-gray-500 transition-colors duration-200 hover:text-[#8B6A32] dark:text-[#AAA9A3] dark:hover:text-[#DDBC7C]"
                                    >
                                        #{tag.replace(/\s+/g, '')}
                                    </Link>
                                ))}
                            </div>
                        )}

                    </div>
                )}

                {/* Fecha, hora y opción para ocultar contenido */}
                <div className={`mt-4 flex flex-wrap items-center justify-between gap-2 ${
                    isSideVideo ? 'order-5' : ''
                }`}>

                    <p className="text-xs text-gray-500 dark:text-[#AAA9A3]">
                        {date} · {time}
                    </p>

                    {contentWarning?.enabled && isRevealed(postId) && (
                        <button
                            type="button"
                            onClick={() => hidePost(postId)}
                            className="relative z-20 cursor-pointer text-xs text-gray-500 transition-colors duration-200 hover:text-[#8B6A32] dark:text-[#AAA9A3] dark:hover:text-[#DDBC7C]"
                        >
                            Ocultar contenido
                        </button>
                    )}

                </div>

            </div>

        </article>
    );
}

export default PostCard;
