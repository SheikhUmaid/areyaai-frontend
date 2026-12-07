import React, { useState, useCallback, useRef, useEffect } from 'react';
import { FiImage, FiVideo, FiAlertCircle, FiChevronDown, FiX, FiSearch } from 'react-icons/fi';
import { BsGrid } from 'react-icons/bs';
import ImageCard from './imageCard';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { searchPrompts } from '../services/promptService';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

// ─── Skeleton Card ────────────────────────────────────────────────────────────
function SkeletonCard() {
    return (
        <div className="rounded-2xl mb-4 break-inside-avoid overflow-hidden bg-stone-200 animate-pulse">
            <div className="w-full bg-stone-300" style={{ height: `${Math.floor(Math.random() * 120) + 180}px` }} />
        </div>
    );
}

// ─── Filter Dropdown ──────────────────────────────────────────────────────────
function FilterDropdown({ label, options, value, onChange }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const selectedLabel = options.find((o) => o.value === value)?.label;
    const isActive = !!value;

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen((p) => !p)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${isActive
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
            >
                {selectedLabel || label}
                {isActive ? (
                    <FiX
                        className="text-xs ml-0.5"
                        onClick={(e) => { e.stopPropagation(); onChange(''); setOpen(false); }}
                    />
                ) : (
                    <FiChevronDown className="text-xs" />
                )}
            </button>

            {open && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-stone-200 rounded-2xl shadow-xl z-40 min-w-[160px] py-1.5 overflow-hidden">
                    {options.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => { onChange(opt.value); setOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors ${value === opt.value
                                    ? 'bg-stone-100 text-stone-900 font-semibold'
                                    : 'text-stone-600 hover:bg-stone-50'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── Tab Definitions ──────────────────────────────────────────────────────────
const TABS = [
    { id: 'all', label: 'All', icon: <BsGrid /> },
    { id: 'image', label: 'Images', icon: <FiImage /> },
    { id: 'video', label: 'Videos', icon: <FiVideo /> },
];

const CATEGORY_OPTIONS = [
    { value: 'development', label: 'Development' },
    { value: 'design', label: 'UI/UX & Design' },
    { value: 'writing', label: 'Content Writing' },
    { value: 'marketing', label: 'Marketing & SEO' },
    { value: 'productivity', label: 'Productivity' },
];

const AI_TOOL_OPTIONS = [
    { value: 'ChatGPT', label: 'ChatGPT' },
    { value: 'Gemini', label: 'Gemini' },
    { value: 'Claude', label: 'Claude' },
    { value: 'Midjourney', label: 'Midjourney' },
    { value: 'Perplexity', label: 'Perplexity' },
    { value: 'GitHub Copilot', label: 'GitHub Copilot' },
];

const SORT_OPTIONS = [
    { value: '', label: 'Newest' },
    { value: 'popular', label: 'Most Popular' },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TheWall() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('all');
    const [filters, setFilters] = useState({ category: '', aiTool: '', sort: '' });
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);

    const { prompts, loading, error, hasMore, loaderRef } = useInfiniteScroll(activeTab, filters);

    const showToast = useCallback((message) => {
        toast.error(message);
    }, []);

    const setFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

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

    const hasActiveFilters = filters.category || filters.aiTool || filters.sort || searchQuery;

    // Derived state for display
    let displayPrompts = searchResults !== null ? searchResults : prompts;
    const isDisplayLoading = searchResults !== null ? isSearching : loading;
    const isDisplayError = searchResults !== null ? null : error;

    if (searchResults !== null) {
        if (filters.category) displayPrompts = displayPrompts.filter(p => p.category === filters.category);
        if (filters.aiTool) displayPrompts = displayPrompts.filter(p => p.aiTool === filters.aiTool);
        if (activeTab !== 'all') displayPrompts = displayPrompts.filter(p => p.type === activeTab);
        if (filters.sort === 'popular') displayPrompts = [...displayPrompts].sort((a, b) => b.likes - a.likes);
    }

    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pb-20">
            {/* ── Top Filter / Tab Bar ─────────────────────────────────── */}
            <div className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-stone-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
                    <div className="flex flex-col md:flex-row-reverse md:items-center justify-between gap-3">
                        {/* Top row in mobile: Tabs + Search Icon */}
                        <div className="flex items-center justify-between w-full md:w-auto">
                            {/* All / Images / Videos Toggle */}
                            <div className="flex items-center bg-stone-100 p-1 rounded-full border border-stone-200 w-fit">
                                {TABS.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                                                ? 'bg-stone-900 text-white shadow-sm'
                                                : 'text-stone-600 hover:text-stone-900'
                                            }`}
                                    >
                                        {tab.icon}
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            
                            {/* Mobile Search Icon */}
                            <button
                                onClick={() => navigate('/search')}
                                className="md:hidden flex items-center justify-center p-2 rounded-full bg-stone-100 border border-stone-200 text-stone-600 hover:text-stone-900 transition-colors"
                            >
                                <FiSearch className="text-lg" />
                            </button>
                        </div>

                        {/* Filter dropdowns */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <FilterDropdown
                                label="Category"
                                options={CATEGORY_OPTIONS}
                                value={filters.category}
                                onChange={(v) => setFilter('category', v)}
                            />
                            <FilterDropdown
                                label="AI Tools"
                                options={AI_TOOL_OPTIONS}
                                value={filters.aiTool}
                                onChange={(v) => setFilter('aiTool', v)}
                            />
                            <FilterDropdown
                                label="Newest"
                                options={SORT_OPTIONS}
                                value={filters.sort}
                                onChange={(v) => setFilter('sort', v)}
                            />
                            {hasActiveFilters && (
                                <button
                                    onClick={() => { setFilters({ category: '', aiTool: '', sort: '' }); setSearchQuery(''); }}
                                    className="flex items-center gap-1 px-3 py-2 text-xs text-stone-500 hover:text-stone-900 transition-colors"
                                >
                                    <FiX className="text-xs" /> Clear all
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Masonry Grid ─────────────────────────────────────────── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6">

                {/* Error State */}
                {isDisplayError && !isDisplayLoading && (
                    <div className="flex flex-col items-center justify-center py-24 text-stone-400 gap-3">
                        <FiAlertCircle className="text-4xl text-red-400" />
                        <p className="text-sm">{isDisplayError}</p>
                    </div>
                )}

                {/* Empty State */}
                {!isDisplayLoading && !isDisplayError && displayPrompts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 text-stone-400 gap-3">
                        <BsGrid className="text-4xl" />
                        <p className="text-sm font-medium">No prompts found.</p>
                        {hasActiveFilters && (
                            <button
                                onClick={() => { setFilters({ category: '', aiTool: '', sort: '' }); setSearchQuery(''); }}
                                className="text-xs underline hover:text-stone-900"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                )}

                {/* Grid */}
                {displayPrompts.length > 0 && (
                    <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 [column-fill:_balance]">
                        {displayPrompts.map((item) => (
                            <ImageCard
                                key={item._id}
                                item={item}
                                onToast={showToast}
                            />
                        ))}
                    </div>
                )}

                {/* Skeleton Loading */}
                {isDisplayLoading && (
                    <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 [column-fill:_balance] mt-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                )}

                {/* Sentinel div */}
                {hasMore && !isDisplayLoading && !searchQuery && (
                    <div ref={loaderRef} className="h-16 flex items-center justify-center text-stone-400 text-xs">
                        Loading more...
                    </div>
                )}

                {/* End of feed */}
                {!hasMore && displayPrompts.length > 0 && !searchQuery && (
                    <div className="flex items-center justify-center py-10 text-stone-300 text-xs gap-2">
                        <span className="h-px w-12 bg-stone-200" />
                        You've seen it all
                        <span className="h-px w-12 bg-stone-200" />
                    </div>
                )}
            </div>
        </div>
    );
}