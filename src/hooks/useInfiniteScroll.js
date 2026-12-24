import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchScrollPrompts } from '../services/promptService';

/**
 * Custom hook for infinite scrolling prompts from the backend.
 * Automatically resets and re-fetches when the active tab or filters change.
 *
 * @param {'all' | 'image' | 'video'} activeTab - The current content type filter
 * @param {{ category?: string, aiTool?: string, sort?: string }} filters - Additional filters
 * @returns {{ prompts, loading, error, hasMore, loaderRef }}
 */
export function useInfiniteScroll(activeTab, filters = {}) {
    const [prompts, setPrompts] = useState([]);
    const [cursor, setCursor] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loaderRef = useRef(null);
    const generation = useRef(0);
    const isFetchingRef = useRef(false);

    // Serialize filters to use as a dependency key
    const filtersKey = JSON.stringify(filters);

    const fetchMore = useCallback(async (currentCursor) => {
        if (isFetchingRef.current) return;
        const request = generation.current;
        isFetchingRef.current = true;
        setLoading(true);
        setError(null);

        try {
            const data = await fetchScrollPrompts(activeTab, currentCursor, 12, JSON.parse(filtersKey));
            if (request !== generation.current) return;
            setPrompts((prev) => {
                const existingIds = new Set(prev.map((p) => p._id));
                const newItems = data.prompts.filter((p) => !existingIds.has(p._id));
                return [...prev, ...newItems];
            });
            setCursor(data.pagination.nextCursor);
            setHasMore(data.pagination.hasMore);
        } catch (err) {
            if (request !== generation.current) return;
            setError('Failed to load prompts. Please try again.');
            console.error('Infinite scroll fetch error:', err);
        } finally {
            if (request === generation.current) {
                setLoading(false);
                isFetchingRef.current = false;
            }
        }
    }, [activeTab, filtersKey]);

    // Reset everything when the tab or filters change, then fetch the first page
    useEffect(() => {
        const version = ++generation.current;
        const timer = setTimeout(() => {
            setPrompts([]);
            setCursor(null);
            setHasMore(true);
            setError(null);
            isFetchingRef.current = false;
            fetchMore(null);
        }, 0);
        return () => { clearTimeout(timer); generation.current = version + 1; };
    }, [fetchMore]);

    // Set up the IntersectionObserver on the sentinel div
    useEffect(() => {
        const sentinel = loaderRef.current;
        if (!sentinel || !cursor || !hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const first = entries[0];
                if (first.isIntersecting && hasMore && !isFetchingRef.current) {
                    fetchMore(cursor);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [cursor, hasMore, fetchMore]);

    return { prompts, loading, error, hasMore, loaderRef, retry: () => fetchMore(cursor) };
}
