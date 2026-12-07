import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { uploadNewPrompt, updatePrompt } from '../services/promptService';
import api from '../services/api';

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
    const [uploadProgress, setUploadProgress] = useState(0);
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

    const simulateUploadProgress = () => {
        setUploadProgress(0);
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 25 + 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            setUploadProgress(Math.min(Math.round(progress), 100));
        }, 120);
    };

    const processFile = (file) => {
        if (!file) return;
        const videoTypes = ['video/mp4', 'video/webm', 'video/ogg'];
        const fileIsVideo = videoTypes.includes(file.type);
        setImageFile(file);
        setIsVideo(fileIsVideo);
        setImagePreview(URL.createObjectURL(file));
        simulateUploadProgress();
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
        setUploadProgress(0);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isEditMode && !imageFile) {
            toast.error('Please upload a cover image.');
            return;
        }
        if (!formData.category) {
            toast.error('Please select a category.');
            return;
        }

        setSubmitting(true);
        setPublishProgress(0);

        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress >= 90) {
                progress = 90;
                clearInterval(progressInterval);
            }
            setPublishProgress(Math.round(progress));
        }, 200);

        try {
            if (isEditMode) {
                await updatePrompt(id, formData);
                clearInterval(progressInterval);
                setPublishProgress(100);
                toast.success('Prompt updated successfully!');
                setTimeout(() => navigate(-1), 500);
            } else {
                const data = new FormData();
                data.append('image', imageFile);
                data.append('promptTitle', formData.promptTitle);
                data.append('promptDescription', formData.promptDescription);
                data.append('promptContent', formData.promptContent);
                data.append('aiTool', formData.aiTool);
                data.append('category', formData.category);
                data.append('type', formData.type);

                await uploadNewPrompt(data);
                clearInterval(progressInterval);
                setPublishProgress(100);
                toast.success('Prompt published successfully!');
                setTimeout(() => navigate('/profile'), 500);
            }
        } catch (err) {
            clearInterval(progressInterval);
            setPublishProgress(0);
            console.error(isEditMode ? 'Update failed:' : 'Upload failed:', err);
            const msg = err?.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'publish'} prompt. Please try again.`;
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancel = () => navigate(-1);

    return {
        formData,
        setFormData,
        imagePreview,
        isVideo,
        uploadProgress,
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
