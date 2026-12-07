import React from 'react';
import { FiUpload, FiChevronDown, FiSend, FiX, FiImage, FiVideo, FiCheck } from 'react-icons/fi';
import { usePublishPrompt } from '../hooks/usePublishPrompt';

const AI_TOOLS = ['ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'Perplexity', 'GitHub Copilot'];
const CATEGORIES = [
    { value: 'development', label: 'Development & Coding' },
    { value: 'design', label: 'UI/UX & Design' },
    { value: 'writing', label: 'Content Writing' },
    { value: 'marketing', label: 'Marketing & SEO' },
    { value: 'productivity', label: 'Productivity' },
];

export default function PublishPrompt() {
    const {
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
    } = usePublishPrompt();

    if (loadingData) {
        return (
            <div className="min-h-screen bg-stone-50 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-stone-300 border-t-stone-900 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-900 py-12 px-4 sm:px-6 lg:px-8">

            {/* Publishing Progress Overlay */}
            {submitting && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center gap-5">
                    <div className="bg-white rounded-2xl p-8 w-full max-w-sm mx-4 shadow-2xl text-center space-y-4">
                        <div className="w-14 h-14 mx-auto rounded-full bg-stone-100 flex items-center justify-center">
                            {publishProgress === 100 ? (
                                <FiCheck className="text-2xl text-emerald-500" />
                            ) : (
                                <div className="w-7 h-7 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin" />
                            )}
                        </div>
                        <div>
                            <p className="font-bold text-stone-900 text-lg">
                                {publishProgress === 100
                                    ? (isEditMode ? 'Updated!' : 'Published!')
                                    : (isEditMode ? 'Updating your prompt...' : 'Publishing your prompt...')}
                            </p>
                            <p className="text-sm text-stone-400 mt-1">
                                {publishProgress < 100
                                    ? 'Uploading to the server, hang tight...'
                                    : 'Redirecting you now...'}
                            </p>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-stone-900 h-2 rounded-full transition-all duration-300 ease-out"
                                style={{ width: `${publishProgress}%` }}
                            />
                        </div>
                        <p className="text-xs text-stone-400">{publishProgress}%</p>
                    </div>
                </div>
            )}

            <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-stone-200 shadow-sm p-8 sm:p-12">
                
                {/* Header Section */}
                <div className="mb-10 pb-6 border-b border-stone-100">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-1">
                        {isEditMode ? 'Edit Prompt' : 'Publish a Prompt'}
                    </h1>
                    <p className="text-sm text-stone-500">
                        {isEditMode ? 'Update your prompt details below.' : 'Share your AI prompt with the community.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* SECTION 1: Basic Information */}
                    <div className="space-y-4">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                            Basic Information
                        </h2>

                        {/* Prompt Title */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Prompt Title <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-2">A clear and descriptive title.</p>
                            <input
                                type="text"
                                name="promptTitle"
                                placeholder="e.g. React Native App Architecture Generator"
                                value={formData.promptTitle}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>

                        {/* Short Description */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Short Description <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-2">Briefly explain what your prompt does.</p>
                            <input
                                type="text"
                                name="promptDescription"
                                placeholder="Write a short summary of your prompt..."
                                value={formData.promptDescription}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>
                    </div>

                    {/* SECTION 2: Cover Image / Video */}
                    <div className="space-y-4 pt-4 border-t border-stone-100">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                            Cover Media
                        </h2>
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Cover Image or Video {isEditMode ? '' : <span className="text-red-500">*</span>}
                            </label>
                            <p className="text-xs text-stone-400 mb-3">
                                {isEditMode
                                    ? 'Cover media cannot be changed while editing.'
                                    : 'Upload an image or video. (JPG, PNG, WebP, MP4, WebM)'}
                            </p>

                            {imagePreview ? (
                                /* Media Preview */
                                <div className="space-y-3">
                                    <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                                        {isVideo ? (
                                            <video
                                                src={imagePreview}
                                                className="w-full max-h-72 object-cover"
                                                controls
                                                muted
                                            />
                                        ) : (
                                            <img
                                                src={imagePreview}
                                                alt="Cover preview"
                                                className="w-full max-h-72 object-cover"
                                            />
                                        )}
                                        {!isEditMode && (
                                            <button
                                                type="button"
                                                onClick={handleRemoveImage}
                                                className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-stone-700 hover:bg-white shadow-md transition-all"
                                            >
                                                <FiX className="text-sm" />
                                            </button>
                                        )}
                                    </div>

                                    {/* Upload Progress Bar */}
                                    {uploadProgress > 0 && uploadProgress < 100 && (
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-xs text-stone-500">
                                                <span>Uploading {isVideo ? 'video' : 'image'}...</span>
                                                <span>{uploadProgress}%</span>
                                            </div>
                                            <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                                                <div
                                                    className="bg-stone-900 h-1.5 rounded-full transition-all duration-150 ease-out"
                                                    style={{ width: `${uploadProgress}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                    {uploadProgress === 100 && (
                                        <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
                                            <FiCheck className="text-base" />
                                            {isVideo ? 'Video' : 'Image'} ready to publish
                                        </div>
                                    )}
                                </div>
                            ) : (
                                /* Drag & Drop Box */
                                <div
                                    className="border-2 border-dashed border-stone-300 hover:border-stone-500 rounded-2xl p-10 text-center bg-stone-50/50 transition-all cursor-pointer flex flex-col items-center justify-center gap-2"
                                    onClick={() => fileInputRef.current?.click()}
                                    onDrop={handleDrop}
                                    onDragOver={(e) => e.preventDefault()}
                                >
                                    <div className="w-11 h-11 rounded-full bg-white shadow-xs border border-stone-200 flex items-center justify-center text-stone-500 mb-1">
                                        <FiImage className="text-xl" />
                                    </div>
                                    <p className="text-sm font-semibold text-stone-700">
                                        Click to upload or drag & drop
                                    </p>
                                    <p className="text-xs text-stone-400">JPG, PNG, WebP, MP4, WebM · Max 10MB</p>
                                </div>
                            )}

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>

                    {/* SECTION 3: Prompt Content */}
                    <div className="space-y-4 pt-4 border-t border-stone-100">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                            Prompt Content
                        </h2>

                        {/* Prompt Body */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Prompt <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-2">
                                Write or paste your complete AI prompt. Be clear and specific.
                            </p>
                            <textarea
                                name="promptContent"
                                rows="6"
                                placeholder="e.g. You are an expert UI/UX designer. Your task is to..."
                                value={formData.promptContent}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400 resize-y"
                                required
                            />
                        </div>

                        {/* Prompt Type */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Prompt Type <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-3">Does this prompt generate images or videos?</p>
                            <div className="flex items-center bg-stone-100 p-1 rounded-full border border-stone-200 w-fit">
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, type: 'image' }))}
                                    className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                        formData.type === 'image'
                                            ? 'bg-stone-900 text-white shadow-sm'
                                            : 'text-stone-600 hover:text-stone-900'
                                    }`}
                                >
                                    <FiImage className="text-base" /> Image
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, type: 'video' }))}
                                    className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                        formData.type === 'video'
                                            ? 'bg-stone-900 text-white shadow-sm'
                                            : 'text-stone-600 hover:text-stone-900'
                                    }`}
                                >
                                    <FiVideo className="text-base" /> Videos
                                </button>
                            </div>
                        </div>

                        {/* Select an AI Tool */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Select an AI Tool <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-3">Which AI model is this prompt designed for?</p>
                            <div className="flex flex-wrap gap-2">
                                {AI_TOOLS.map((tool) => (
                                    <button
                                        type="button"
                                        key={tool}
                                        onClick={() => handleToolSelect(tool)}
                                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                                            formData.aiTool === tool
                                                ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                                                : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                                        }`}
                                    >
                                        {tool}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Category Dropdown */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-800 mb-1">
                                Category <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-stone-400 mb-2">Select the category that best describes your prompt.</p>
                            <div className="relative max-w-xs">
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full appearance-none px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all text-stone-700 cursor-pointer pr-10"
                                    required
                                >
                                    <option value="" disabled>Choose a category</option>
                                    {CATEGORIES.map((c) => (
                                        <option key={c.value} value={c.value}>{c.label}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-stone-500">
                                    <FiChevronDown />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center justify-center gap-2 py-3 px-8 bg-stone-900 hover:bg-black text-white rounded-2xl font-medium text-sm transition-all shadow-lg shadow-stone-900/10 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <FiSend className="text-xs" />
                            <span>{isEditMode ? 'Update Prompt' : 'Publish Prompt'}</span>
                        </button>
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleCancel}
                            className="py-3 px-6 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-2xl font-medium text-sm transition-all active:scale-[0.99] disabled:opacity-60"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}