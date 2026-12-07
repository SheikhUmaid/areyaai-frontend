import React, { useState, useCallback } from 'react';
import { toast } from 'sonner';
import ImageCard from '../components/imageCard';
import { FiUser, FiAlertCircle, FiImage, FiVideo, FiPlus, FiEdit2, FiCheck, FiBookmark } from 'react-icons/fi';
import { BsCheckCircleFill } from 'react-icons/bs';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useUserPrompts } from '../hooks/useUserPrompts';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('published');
    const [mediaFilter, setMediaFilter] = useState('image');
    const { user, logout, deleteProfile, isLoading } = useAuth();
    const navigate = useNavigate();
    const { createdPrompts, savedPrompts, loading: promptsLoading, error: promptsError } = useUserPrompts(user?._id);
    const handleToast = useCallback((msg) => toast.error(msg), []);

    const basePrompts = activeTab === 'published' ? createdPrompts : savedPrompts;
    const displayedPrompts = basePrompts.filter(p => p.type === mediaFilter);

    const TABS = [
        { id: 'published', label: 'Published' },
        { id: 'saved', label: 'Saved' },
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-stone-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* â”€â”€ Top Header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-stone-200/60">
                    <div>
                        <h1 className="text-2xl font-bold text-stone-900">My Profile</h1>
                        <p className="text-sm text-stone-500 mt-0.5">Manage your account, prompts, and collections.</p>
                    </div>

                    {/* Media type filter */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setMediaFilter('image')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${mediaFilter === 'image'
                                    ? 'bg-black text-white'
                                    : 'bg-stone-100 hover:bg-stone-200 text-stone-500'
                                }`}
                        >
                            <FiImage className="text-base" />
                            Image
                        </button>
                        <button
                            onClick={() => setMediaFilter('video')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${mediaFilter === 'video'
                                    ? 'bg-black text-white'
                                    : 'bg-stone-100 hover:bg-stone-200 text-stone-500'
                                }`}
                        >
                            <FiVideo className="text-base" />
                            Videos
                        </button>
                    </div>
                </div>

                {/* â”€â”€ Two Column Layout â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                <div className="flex flex-col lg:flex-row gap-6 items-start">

                    {/* â”€â”€ Left: Profile Card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                    <div className="w-full lg:w-56 shrink-0">
                        <div className="relative rounded-2xl overflow-hidden bg-stone-100 shadow-sm" style={{ minHeight: '260px' }}>
                            {/* Background avatar */}
                            <img
                                src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=e7e5e4&color=57534e&size=512`}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Info on top */}
                            <div className="relative z-10 p-4 flex flex-col justify-end h-full" style={{ minHeight: '260px' }}>

                                <div className="text-white">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <span className="font-bold text-sm">{user?.fullName || 'User'}</span>
                                        <BsCheckCircleFill className="text-blue-400 text-xs" />
                                    </div>
                                    <p className="text-xs text-white/70 leading-snug mb-3">
                                        {user?.bio || 'No bio yet.'}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-xs text-white/80">
                                            <span><strong className="text-white">{createdPrompts.length}</strong> posts</span>
                                            <span><strong className="text-white">{savedPrompts.length}</strong> saved</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* â”€â”€ Right: Tabs + Content â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                    <div className="flex-1 min-w-0">
                        {/* Tab pills */}
                        <div className="flex items-center gap-2 mb-6">
                            {TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === tab.id
                                            ? 'bg-blue-500 text-white shadow-sm'
                                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Content grid */}
                        {promptsLoading ? (
                            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className="rounded-2xl mb-4 break-inside-avoid overflow-hidden bg-stone-200 animate-pulse">
                                        <div className="w-full bg-stone-300" style={{ height: `${Math.floor(Math.random() * 100) + 160}px` }} />
                                    </div>
                                ))}
                            </div>
                        ) : promptsError ? (
                            <div className="flex flex-col items-center justify-center py-24 text-stone-400 gap-3">
                                <FiAlertCircle className="text-4xl text-red-400" />
                                <p className="text-sm">{promptsError}</p>
                            </div>
                        ) : displayedPrompts.length > 0 ? (
                            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
                                {displayedPrompts.map((item) => (
                                    <ImageCard
                                        key={item._id}
                                        item={item}
                                        onToast={handleToast}
                                        initialSaved={activeTab === 'saved'}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-24 text-center max-w-xs mx-auto space-y-3">
                                <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                                    <FiBookmark className="text-2xl" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-stone-700 text-lg">Nothing Saved Yet</h3>
                                    <p className="text-sm text-stone-400 mt-1">
                                        {activeTab === 'published'
                                            ? `You haven't published any ${mediaFilter} prompts yet.`
                                            : `Save prompts while exploring to build your personal AI library.`}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
