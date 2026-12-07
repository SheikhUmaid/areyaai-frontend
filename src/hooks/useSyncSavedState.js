import { useEffect } from 'react';
import { useAuth } from './useAuth';
import { fetchSavedPrompts } from '../services/promptService';

/**
 * Syncs the user's saved prompt IDs from the backend into localStorage
 * so that ImageCards across all pages (Explore, Search, Trending) can
 * show the correct golden bookmark state immediately on mount.
 *
 * Runs once per login session.
 */
export function useSyncSavedState() {
    const { user } = useAuth();

    useEffect(() => {
        if (!user?._id) return;

        fetchSavedPrompts()
            .then((res) => {
                const prompts = res.data
                    .map((saveItem) => saveItem.promptId)
                    .filter(Boolean);

                prompts.forEach((prompt) => {
                    const key = `saved__${user._id}__${prompt._id}`;
                    // Only set if not already tracked — don't overwrite unsave actions done this session
                    if (localStorage.getItem(key) === null) {
                        localStorage.setItem(key, 'true');
                    }
                });
            })
            .catch(() => {
                // Silently fail — this is a background sync, not critical
            });
    }, [user?._id]);
}
