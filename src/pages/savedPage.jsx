import React, { useCallback, useState } from 'react';
import { toast } from 'sonner';
import ImageCard from '../components/imageCard';
import { useSavedPrompts } from '../hooks/useSavedPrompts';
import { FiBookmark, FiAlertCircle, FiImage, FiVideo } from 'react-icons/fi';

export default function SavedPage() {
    const { savedPrompts, loading, error } = useSavedPrompts();
    const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'image' | 'video'

    const handleToast = useCallback((msg) => {
        toast.error(msg);
    }, []);

    const filteredPrompts = savedPrompts.filter((p) => {
        if (activeFilter === 'all') return true;
        return p.type === activeFilter;
    });

    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Top Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-200/60 pb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-stone-900">My Library</h1>
                        <p className="text-sm text-stone-500 mt-1">Access your saved prompts anytime.</p>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setActiveFilter('image')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                activeFilter === 'image'
                                    ? 'bg-black text-white'
                                    : 'bg-stone-100 hover:bg-stone-200 text-stone-500'
                            }`}
                        >
                            <FiImage className="text-base" />
                            Image
                        </button>
                        <button
                            onClick={() => setActiveFilter('video')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                activeFilter === 'video'
                                    ? 'bg-black text-white'
                                    : 'bg-stone-100 hover:bg-stone-200 text-stone-500'
                            }`}
                        >
                            <FiVideo className="text-base" />
                            Videos
                        </button>
                    </div>
                </div>

                {/* Grid list */}
                <div className="pt-2">
                    {loading ? (
                        <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 [column-fill:_balance]">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="rounded-2xl mb-4 break-inside-avoid overflow-hidden bg-stone-200 animate-pulse">
                                    <div className="w-full bg-stone-300" style={{ height: `${Math.floor(Math.random() * 100) + 160}px` }} />
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-24 text-stone-400 gap-3">
                            <FiAlertCircle className="text-4xl text-red-400" />
                            <p className="text-sm">{error}</p>
                        </div>
                    ) : filteredPrompts.length > 0 ? (
                        <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 [column-fill:_balance]">
                            {filteredPrompts.map((item) => (
                                <ImageCard key={item._id} item={item} onToast={handleToast} initialSaved={true} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-32 text-center max-w-md mx-auto space-y-3">
                            <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-2">
                                {activeFilter === 'video' ? <FiVideo className="text-2xl" /> : <FiBookmark className="text-2xl" />}
                            </div>
                            <div>
                                <h3 className="font-semibold text-stone-700 text-lg">
                                    {activeFilter === 'all'
                                        ? 'Nothing Saved Yet'
                                        : `No Saved ${activeFilter === 'video' ? 'Videos' : 'Images'}`}
                                </h3>
                                <p className="text-sm text-stone-400 mt-1">
                                    {activeFilter === 'all'
                                        ? 'Save prompts while exploring to build your personal AI library.'
                                        : `You haven't saved any ${activeFilter === 'video' ? 'video' : 'image'} prompts yet.`}
                                </p>
                            </div>
                            {activeFilter !== 'all' && (
                                <button
                                    onClick={() => setActiveFilter('all')}
                                    className="text-xs text-stone-500 underline hover:text-stone-900 transition-colors"
                                >
                                    Show all saved
                                </button>
                            )}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
