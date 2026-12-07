import { useState, useEffect } from 'react';
import { fetchRelatedPrompts } from '../services/promptService';

export function useRelatedPrompts(promptId) {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!promptId) return;
        let isMounted = true;
        setLoading(true);
        setError(null);

        fetchRelatedPrompts(promptId, 10)
            .then(res => {
                if (isMounted) setPrompts(res.data || []);
            })
            .catch(err => {
                if (isMounted) {
                    console.error("Failed to load related prompts:", err);
                    setError("Could not load related prompts.");
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => { isMounted = false; };
    }, [promptId]);

    return { prompts, loading, error };
}
