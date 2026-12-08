import BirthdayWidget from './widgets/BirthdayWidget.jsx';
import WishlistWidget from './widgets/WishlistWidget';
import SocialWidget from './widgets/SocialWidget.jsx';
import RelatedPosts from './widgets/RelatedPostsWidget.jsx';
import { useMatch } from 'react-router-dom';
import { posts } from '../data/posts';
import { getRelatedPosts } from '../utils/getRelatedPosts';

function RightSidebar() {
    const articleMatch = useMatch('/blog/:slug');

    const currentPost = articleMatch
        ? posts.find(
            (post) =>
                post.type === 'article' &&
                post.slug === articleMatch.params.slug
        )
        : null;

    const relatedPosts = getRelatedPosts(currentPost, posts);

    if (relatedPosts.length > 0) {
        return (
            <aside className="h-full">
                <div className="sticky top-[89px]">
                    <RelatedPosts posts={relatedPosts} />
                </div>
            </aside>
        );
    }

    return (
        <aside className="flex h-full flex-col gap-6">

            {/* Se desplaza normalmente */}
            <BirthdayWidget />

            {/* Se mantiene visible después del scroll */}
            <div className="sticky top-[89px] flex flex-col gap-6">
                <WishlistWidget />
                <SocialWidget />
            </div>

        </aside>
    );
}

export default RightSidebar;