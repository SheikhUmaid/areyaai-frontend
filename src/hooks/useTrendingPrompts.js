import { useState, useEffect } from 'react';
import { fetchTrendingPrompts } from '../services/promptService';

export function useTrendingPrompts(initialCategory = 'liked') {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [category, setCategory] = useState(initialCategory);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError(null);

        fetchTrendingPrompts(category)
            .then(res => {
                if (isMounted) {
                    setPrompts(res.data || []);
                }
            })
            .catch(err => {
                if (isMounted) {
                    console.error("Failed to load trending prompts:", err);
                    setError("Could not load trending prompts. Please try again.");
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [category]);

    return {
        prompts,
        loading,
        error,
        category,
        setCategory
    };
}
