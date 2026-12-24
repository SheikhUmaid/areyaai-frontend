import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { uploadNewPrompt, updatePrompt } from '../services/promptService';
import api from '../services/api';

export const COVER_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/ogg'];
export const MAX_COVER_MB = 50;

export function usePublishPrompt() {
    const navigate = useNavigate();
    const { id } = useParams(); // For edit mode
    const isEditMode = !!id;

    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        promptTitle: '',
        promptDescription: '',
        promptContent: '',
        aiTool: 'ChatGPT',
        category: '',
        type: 'image',
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isVideo, setIsVideo] = useState(false);
    const [publishProgress, setPublishProgress] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [loadingData, setLoadingData] = useState(isEditMode);

    useEffect(() => {
        if (!isEditMode) return;

        const fetchPrompt = async () => {
            try {
                const res = await api.get(`/prompts/prompt/${id}`);
                const prompt = res.data.data;
                setFormData({
                    promptTitle: prompt.promptTitle || '',
                    promptDescription: prompt.shortDescription || '',
                    promptContent: prompt.promptContent || '',
                    aiTool: prompt.aiTool || 'ChatGPT',
                    category: prompt.category || '',
                    type: prompt.type || 'image',
                });
                setImagePreview(prompt.coverImage);
                setIsVideo(prompt.type === 'video');
            } catch (err) {
                console.error("Failed to load prompt for editing", err);
                toast.error("Could not load prompt for editing.");
            } finally {
                setLoadingData(false);
            }
        };

        fetchPrompt();
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleToolSelect = (tool) => {
        setFormData(prev => ({ ...prev, aiTool: tool }));
    };

    useEffect(() => {
        if (imagePreview?.startsWith('blob:')) {
            return () => URL.revokeObjectURL(imagePreview);
        }
    }, [imagePreview]);

    const processFile = (file) => {
        if (!file) return;
        if (!COVER_TYPES.includes(file.type) || file.size > MAX_COVER_MB * 1024 * 1024) {
            toast.error(`Choose a supported image or video up to ${MAX_COVER_MB} MB.`);
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }
        const video = file.type.startsWith('video/');
        setImageFile(file);
        setIsVideo(video);
        setImagePreview(URL.createObjectURL(file));
        if (video) setFormData(previous => ({ ...previous, type: 'video' }));
    };

    const handleImageChange = (e) => {
        if (isEditMode) return;
        processFile(e.target.files[0]);
    };

    const handleDrop = (e) => {
        if (isEditMode) return;
        e.preventDefault();
        processFile(e.dataTransfer.files[0]);
    };

    const handleRemoveImage = () => {
        if (isEditMode) return;
        setImageFile(null);
        setImagePreview(null);
        setIsVideo(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isEditMode && !imageFile) {
            toast.error('Add a cover image or video.');
            return;
        }
        if (!formData.category) {
            toast.error('Please select a category.');
            return;
        }

        setSubmitting(true);
        setPublishProgress(0);

        try {
            if (isEditMode) {
                await updatePrompt(id, formData);
            } else {
                const data = new FormData();
                data.append('image', imageFile);
                for (const [name, value] of Object.entries(formData)) data.append(name, value);

                await uploadNewPrompt(data, ({ loaded, total }) => {
                    if (total) setPublishProgress(Math.floor(100 * loaded / total));
                });
            }
            toast.success(isEditMode ? 'Prompt updated.' : 'Prompt published.');
            navigate(isEditMode ? `/prompt/${id}` : '/profile', { replace: true });
        } catch (err) {
            setPublishProgress(0);
            console.error(isEditMode ? 'Update failed:' : 'Upload failed:', err);
            const msg = err?.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'publish'} prompt. Please try again.`;
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancel = () => navigate(isEditMode ? `/prompt/${id}` : '/explore');

    return {
        formData,
        setFormData,
        imagePreview,
        isVideo,
        publishProgress,
        submitting,
        loadingData,
        isEditMode,
        fileInputRef,
        handleChange,
        handleToolSelect,
        handleImageChange,
        handleDrop,
        handleRemoveImage,
        handleSubmit,
        handleCancel,
    };
}
