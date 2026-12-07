import React, { useCallback } from 'react';
import { toast } from 'sonner';
import SearchBar from '../components/searchBar';
import ImageCard from '../components/imageCard';
import { useSearch } from '../hooks/useSearch';
import { useLocation } from 'react-router-dom';
import { FiCompass, FiAlertCircle } from 'react-icons/fi';
import { BsGrid } from 'react-icons/bs';
import searchBg from '../assets/search.png';

export default function SearchPage() {
    const { filteredPrompts, searchQuery, loading, error, handleSearch } = useSearch();
    const location = useLocation();

    React.useEffect(() => {
        if (location.state?.query && !searchQuery) {
            handleSearch(location.state.query);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleToast = useCallback((msg) => {
        toast.error(msg);
    }, []);

    return (
        <div className="relative min-h-screen font-sans text-white">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0 bg-black">
                <img 
                    src={searchBg} 
                    alt="Search Background" 
                    className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full flex flex-col min-h-screen">
                
                {/* Hero Section */}
                <div className="w-full pt-20 pb-8 px-4 flex flex-col items-center text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
                        Faymas
                    </h1>
                    <h2 className="text-xl md:text-2xl text-stone-200 font-medium mb-6">
                        The website for prompt engineering
                    </h2>
                    <p className="text-stone-300 max-w-2xl text-sm md:text-base mb-10 text-center">
                        Search millions of AI prompts for Midjourney, Stable Diffusion, Sora, and every leading generative model. Discover hand-picked inspiration from the Faymas community.
                    </p>

                    <div className="w-full max-w-2xl mx-auto">
                        <SearchBar onSearch={handleSearch} />
                    </div>

                    <div className="mt-12 flex flex-col items-center">
                        <p className="text-[11px] tracking-[0.2em] text-stone-400 uppercase font-semibold mb-4">
                            Search by Model
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl">
                            {['ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'Perplexity', 'GitHub Copilot'].map((model) => (
                                <button
                                    key={model}
                                    onClick={() => handleSearch(model)}
                                    className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all backdrop-blur-sm"
                                >
                                    {model}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="flex-1 max-w-7xl w-full mx-auto pb-12 px-4 sm:px-6 lg:px-8">

                    {loading ? (
                        <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 [column-fill:_balance]">
                            {Array.from({ length: 8 }).map((_, i) => (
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
                                <ImageCard key={item._id} item={item} onToast={handleToast} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 max-w-md mx-auto shadow-xl space-y-4">
                            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-stone-300">
                                <FiCompass className="text-xl animate-pulse" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-sm">No prompts found</h3>
                                <p className="text-xs text-stone-400 mt-1">
                                    Try checking for typos or searching for tools like "ChatGPT" or "Midjourney".
                                </p>
                            </div>
                            <button
                                onClick={() => handleSearch('')}
                                className="px-4 py-2 bg-white text-black rounded-xl text-xs font-semibold hover:bg-stone-200 transition-all shadow-md"
                            >
                                Reset search
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
