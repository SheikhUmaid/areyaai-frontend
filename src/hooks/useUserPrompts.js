import { useState, useEffect } from 'react';
import { fetchUserPrompts } from '../services/promptService';
import { fetchSavedPrompts } from '../services/promptService';

export function useUserPrompts(userId) {
    const [createdPrompts, setCreatedPrompts] = useState([]);
    const [savedPrompts, setSavedPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) return;

        setLoading(true);
        setError(null);

        Promise.all([
            fetchUserPrompts(userId),
            fetchSavedPrompts()
        ])
            .then(([createdRes, savedRes]) => {
                setCreatedPrompts(createdRes.data || []);

                const saved = savedRes.data
                    .map(item => item.promptId)
                    .filter(Boolean);
                setSavedPrompts(saved);
            })
            .catch(err => {
                console.error('Failed to load user prompts:', err);
                setError('Could not load prompts. Please try again.');
            })
            .finally(() => setLoading(false));
    }, [userId]);

    return {
        createdPrompts,
        savedPrompts,
        loading,
        error
    };
}
