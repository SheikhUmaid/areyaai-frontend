import { useState, useEffect } from 'react';
import { fetchSavedPrompts } from '../services/promptService';

export function useSavedPrompts() {
    const [savedPrompts, setSavedPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetchSavedPrompts()
            .then(res => {
                // res.data is an array of { _id, userId, promptId: { prompt details } }
                // We only want to keep items where promptId is not null (in case the prompt was deleted)
                const prompts = res.data
                    .map(saveItem => saveItem.promptId)
                    .filter(prompt => prompt !== null);
                
                setSavedPrompts(prompts);
            })
            .catch(err => {
                console.error("Failed to load saved prompts:", err);
                setError("Could not load your saved prompts. Please try again.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return {
        savedPrompts,
        loading,
        error
    };
}
