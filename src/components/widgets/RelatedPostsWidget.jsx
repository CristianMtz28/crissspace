/* Widget de artículos relacionados */

import { Link } from 'react-router-dom';
import { FileText, ShieldAlert } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import { getYouTubeId } from '../../utils/getYouTubeId';
import useContentWarning from '../../hooks/useContentWarning';
import { categories } from '../../data/categories';

function RelatedPosts({ posts = [] }) {
    const { isRevealed } = useContentWarning();

    if (!posts.length) {
        return null;
    }

    return (
        <section className="rounded-2xl border border-gray-200 bg-white bg-[radial-gradient(ellipse_100%_180px_at_top_left,#E8EBF0_0%,transparent_100%)] p-5 dark:border-[#39372F] dark:bg-[#1C1D1C] dark:bg-[radial-gradient(ellipse_100%_180px_at_top_left,#343025_0%,transparent_100%)]">
            <h2 className="text-lg font-semibold">
                Artículos relacionados
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-[#AAA9A3]">
                Más publicaciones que podrían interesarte.
            </p>

            <div className="mt-4 flex flex-col gap-3">

                {posts.map((post) => {
                    const isContentHidden =
                        Boolean(post.contentWarning?.enabled) &&
                        !isRevealed(post.id);

                    const cover = post.cover;
                    let thumbnail = null;

                    if (!isContentHidden && cover?.src) {
                        if (cover.type === 'image') {
                            thumbnail = cover.src;
                        } else if (cover.type === 'youtube') {
                            const videoId = getYouTubeId(cover.src);

                            if (videoId) {
                                thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
                            }
                        } else if (cover.type === 'video') {
                            thumbnail = cover.poster;
                        }
                    }

                    const categoryData = categories.find(
                        (category) => category.name === post.categories?.[0]
                    );

                    const PlaceholderIcon = isContentHidden
                        ? ShieldAlert
                        : categoryData?.icon || FileText;

                    const placeholderColorClass = isContentHidden
                        ? 'bg-[#F5EFE3] text-[#8B6A32] dark:bg-[#29271F] dark:text-[#DDBC7C]'
                        : categoryData?.colorClass ||
                        'bg-[#F5EFE3] text-[#8B6A32] dark:bg-[#29271F] dark:text-[#DDBC7C]';

                    return (
                        <Link
                            key={post.id}
                            to={`/blog/${post.slug}`}
                            className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 transition-colors duration-200 hover:bg-gray-100 dark:border-[#39372F] dark:hover:bg-[#29271F]"
                        >

                            {thumbnail ? (
                                <img
                                    src={thumbnail}
                                    alt=""
                                    loading="lazy"
                                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                                />
                            ) : (
                                <div
                                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg ${placeholderColorClass}`}
                                >
                                    <PlaceholderIcon
                                        size={28}
                                        aria-hidden="true"
                                    />
                                </div>
                            )}

                            <div className="min-w-0 flex-1">
                                <h3 className="text-sm font-medium leading-snug">
                                    {post.title}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500 dark:text-[#AAA9A3]">
                                    {formatDate(post.createdAt)}
                                </p>
                            </div>

                        </Link>
                    );
                })}

            </div>

            <Link
                to="/blog"
                className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-gray-100 dark:border-[#39372F] dark:bg-transparent dark:text-[#DDBC7C] dark:hover:bg-[#29271F]"
            >
                Ver todos los artículos →
            </Link>

        </section>
    );
}

export default RelatedPosts;