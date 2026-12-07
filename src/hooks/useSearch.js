import { useState, useEffect, useCallback } from 'react';
import { searchPrompts, fetchScrollPrompts } from '../services/promptService';

export function useSearch() {
    const [filteredPrompts, setFilteredPrompts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial load / empty search -> fetch general feed
    useEffect(() => {
        if (!searchQuery.trim()) {
            setLoading(true);
            setError(null);
            fetchScrollPrompts('all', null, 12)
                .then(res => {
                    setFilteredPrompts(res.prompts);
                })
                .catch(err => {
                    console.error(err);
                    setError('Failed to load explore feed.');
                })
                .finally(() => setLoading(false));
        }
    }, [searchQuery]);

    const handleSearch = useCallback(async (query) => {
        setSearchQuery(query);
        if (!query.trim()) return; // handled by useEffect

        setLoading(true);
        setError(null);
        try {
            const res = await searchPrompts(query);
            setFilteredPrompts(res.data || []);
        } catch (err) {
            console.error('Search failed:', err);
            setError('Something went wrong while searching.');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        filteredPrompts,
        searchQuery,
        loading,
        error,
        handleSearch
    };
}
