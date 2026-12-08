import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { posts } from '../data/posts';
import { slugify } from '../utils/slugify';

const pageTitles = {
    '/': 'Home',
    '/blog': 'Blog',
    '/quocks': 'Quocks',
    '/wishlist': 'Wishlist',
    '/cine-series': 'Cine y series',
    '/futbol': 'Fútbol',
    '/musica': 'Música',
    '/videojuegos': 'Videojuegos',
    '/comics': 'Cómics',
    '/viajes': 'Viajes',
    '/programacion': 'Programación',
    '/work': 'Work',
};

function PageTitle() {
    const { pathname } = useLocation();

    useEffect(() => {
        let title = pageTitles[pathname] || 'CrissSpace';

        if (pathname.startsWith('/blog/')) {
            const slug = pathname.split('/')[2];

            const post = posts.find(
                (post) => post.type === 'article' && post.slug === slug
            );

            title = post ? post.title : 'Artículo no encontrado';

        } else if (pathname.startsWith('/tag/')) {
            const tagSlug = pathname.split('/')[2];

            const tag = posts
                .flatMap((post) => post.tags || [])
                .find((tag) => slugify(tag) === tagSlug);

            title = tag
                ? `#${tag.replace(/\s+/g, '')}`
                : `#${tagSlug}`;
        }

        document.title = `${title} - Cristian Martínez`;
    }, [pathname]);

    return null;
}

export default PageTitle;