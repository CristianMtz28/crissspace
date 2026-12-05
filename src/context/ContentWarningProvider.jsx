import { useState, useEffect } from 'react';
import ContentWarningContext from './ContentWarningContext';

const STORAGE_KEY = 'crissspace-revealed-posts';

function ContentWarningProvider({ children }) {
    const [revealedPosts, setRevealedPosts] = useState(() => {
        try {
            const stored = sessionStorage.getItem(STORAGE_KEY);
            const parsed = stored ? JSON.parse(stored) : [];

            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            sessionStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(revealedPosts)
            );
        } catch {
            // El estado sigue funcionando aunque el almacenamiento no esté disponible.
        }
    }, [revealedPosts]);

    function isRevealed(postId) {
        return revealedPosts.includes(postId);
    }

    function revealPost(postId) {
        setRevealedPosts((previous) =>
            previous.includes(postId)
                ? previous
                : [...previous, postId]
        );
    }

    function hidePost(postId) {
        setRevealedPosts((previous) =>
            previous.filter((id) => id !== postId)
        );
    }

    return (
        <ContentWarningContext.Provider
            value={{ isRevealed, revealPost, hidePost }}
        >
            {children}
        </ContentWarningContext.Provider>
    );
}

export default ContentWarningProvider;