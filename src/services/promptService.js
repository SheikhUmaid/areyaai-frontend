import api from './api';

/**
 * Fetches prompts for infinite scroll based on the active tab filter.
 * @param {'all' | 'image' | 'video'} tab - The active content type filter
 * @param {string | null} cursor - ISO timestamp of the last fetched item (for pagination)
 * @param {number} limit - Number of items to fetch per page
 */
export const fetchScrollPrompts = async (tab = 'all', cursor = null, limit = 12, filters = {}) => {
    const endpointMap = {
        all: '/prompts/scroll',
        image: '/prompts/scroll-images',
        video: '/prompts/scroll-videos',
    };

    const endpoint = endpointMap[tab] || endpointMap['all'];

    const params = { limit };
    if (cursor) params.cursor = cursor;
    if (filters.category) params.category = filters.category;
    if (filters.aiTool) params.aiTool = filters.aiTool;
    if (filters.sort) params.sort = filters.sort;

    const response = await api.get(endpoint, { params });
    return response.data;
};

/**
 * Toggles the like status of a prompt. Requires auth.
 * @param {string} promptId
 */
export const toggleLike = async (promptId) => {
    const response = await api.post(`/prompts/toggle-like/${promptId}`);
    return response.data;
};

export const toggleSave = async (promptId) => {
    const response = await api.post(`/prompts/toggle-save/${promptId}`);
    return response.data;
};

/**
 * Searches for prompts based on a text query. Requires auth.
 * @param {string} query 
 */
export const searchPrompts = async (query) => {
    const response = await api.get('/prompts/search', { params: { query } });
    return response.data; // { success, data: [...] }
};

/**
 * Fetches the current user's saved prompts. Requires auth.
 */
export const fetchSavedPrompts = async () => {
    const response = await api.get('/prompts/saved');
    return response.data; // { success, data: [...] }
};

/**
 * Fetches all prompts created by a specific user. Requires auth.
 * @param {string} userId
 */
export const fetchUserPrompts = async (userId) => {
    const response = await api.get(`/prompts/user/${userId}`);
    return response.data; // { success, data: [...] }
};

/**
 * Uploads a new prompt with an image file. Requires auth.
 * @param {FormData} formData - FormData containing image + prompt fields
 */
export const uploadNewPrompt = async (formData) => {
    const response = await api.post('/prompts/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data; // { success, data: newPrompt }
};

/**
 * Updates an existing prompt. Requires auth.
 * @param {string} promptId 
 * @param {object|FormData} updateData - Data to update
 */
export const updatePrompt = async (promptId, updateData) => {
    // If updateData is FormData and contains a file, we might need multipart.
    // Assuming backend handles it or we send JSON if no new image.
    // For simplicity, let's just send the data.
    const isFormData = updateData instanceof FormData;
    const response = await api.put(`/prompts/prompt/${promptId}`, updateData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined
    });
    return response.data;
};

/**
 * Deletes an existing prompt. Requires auth.
 * @param {string} promptId 
 */
export const deletePrompt = async (promptId) => {
    const response = await api.delete(`/prompts/prompt/${promptId}`);
    return response.data;
};

/**
 * Fetch trending prompts based on the specified category
 * @param {string} category - One of 'liked', 'copied', 'saved'
 * @returns {Promise<{success: boolean, count: number, data: any[]}>}
 */
export const fetchTrendingPrompts = async (category = 'liked') => {
    try {
        const response = await api.get(`/prompts/trending/${category}?limit=20`);
        return response.data;
    } catch (error) {
        console.error('Error fetching trending prompts:', error);
        throw error;
    }
};

/**
 * Fetch related prompts based on the same category/aiTool
 * @param {string} promptId - The ID of the current prompt
 * @param {number} limit - Number of related prompts to fetch
 */
export const fetchRelatedPrompts = async (promptId, limit = 10) => {
    const response = await api.get(`/prompts/getRelatedPrompts/${promptId}?limit=${limit}`);
    return response.data;
};

/**
 * Fetch a single prompt by ID
 * @param {string} promptId
 */
export const fetchPromptById = async (promptId) => {
    const response = await api.get(`/prompts/prompt/${promptId}`);
    return response.data;
};
