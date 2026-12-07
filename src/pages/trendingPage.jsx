import React, { useState, useEffect } from 'react';
import ImageCard from '../components/imageCard';
import { useTrendingPrompts } from '../hooks/useTrendingPrompts';
import { searchPrompts } from '../services/promptService';
import { FiSearch, FiTrendingUp, FiActivity, FiCalendar, FiStar, FiGlobe, FiEye } from 'react-icons/fi';

export default function TrendingPage() {
    const { prompts, loading, error, category, setCategory } = useTrendingPrompts('liked');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [activeTabLabel, setActiveTabLabel] = useState('Hot');

    useEffect(() => {
        if (searchQuery.trim()) {
            setIsSearching(true);
            searchPrompts(searchQuery.trim()).then(res => {
                setSearchResults(res.data || []);
            }).catch(() => {
                setSearchResults([]);
            }).finally(() => {
                setIsSearching(false);
            });
        } else {
            setSearchResults(null);
        }
    }, [searchQuery]);

    // Derived state for display
    const displayPrompts = searchResults !== null ? searchResults : prompts;
    const isDisplayLoading = searchResults !== null ? isSearching : loading;
    const isDisplayError = searchResults !== null ? null : error;

    const tabs = [
        { label: 'Hot', icon: <FiTrendingUp />, category: 'liked' },
        { label: 'Popular', icon: <FiStar />, category: 'copied' },
        { label: 'Community Picks', icon: <FiGlobe />, category: 'saved' },
    ];

    const handleTabClick = (tab) => {
        setActiveTabLabel(tab.label);
        setCategory(tab.category);
    };

    return (
        <div className="min-h-screen font-sans text-stone-900 bg-white">
            <div className="pt-6 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
                
                {/* Top Search Bar area */}
                <div className="flex w-full gap-3 mb-6">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                            <FiSearch className="text-lg" />
                        </div>
                        <input
                            type="text"
                            placeholder="See what's popular in the AI community right now."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                        />
                    </div>
                    <button className="px-6 py-2.5 bg-stone-900 hover:bg-black text-white rounded-full font-medium text-sm flex items-center gap-2 transition-all shadow-sm active:scale-95 shrink-0">
                        <FiSearch className="text-lg" />
                        Search
                    </button>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center gap-2.5 mb-8">
                    {tabs.map((tab) => {
                        const isActive = activeTabLabel === tab.label;
                        return (
                            <button
                                key={tab.label}
                                onClick={() => handleTabClick(tab)}
                                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    isActive 
                                        ? 'bg-blue-600 text-white shadow-md' 
                                        : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                                }`}
                            >
                                <span className={isActive ? 'text-white' : 'text-stone-400'}>
                                    {tab.icon}
                                </span>
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Heading */}
                <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-6 flex items-center gap-2">
                    Trending Prompts
                </h1>

                {/* Content Area */}
                {isDisplayLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-8 h-8 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin"></div>
                    </div>
                ) : isDisplayError ? (
                    <div className="text-center text-red-500 py-10 bg-red-50 rounded-xl border border-red-100">
                        {isDisplayError}
                    </div>
                ) : displayPrompts.length === 0 ? (
                    <div className="text-center text-stone-500 py-20">
                        {searchQuery ? "No prompts found for your search." : "No trending prompts found for this category."}
                    </div>
                ) : (
                    <div className="columns-2 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
                        {displayPrompts.map((item) => (
                            <div key={item._id || item.id} className="relative group mb-4 break-inside-avoid">
                                <ImageCard item={item} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
