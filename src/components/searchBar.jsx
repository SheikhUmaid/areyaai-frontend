import React, { useState, useEffect, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchBar({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 1000);
    const initialRender = useRef(true);

    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }
        if (onSearch) {
            onSearch(debouncedSearchTerm);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Fallback for manual submit if needed, but useEffect handles most typing
        if (onSearch && searchTerm !== debouncedSearchTerm) {
            onSearch(searchTerm);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-4">
            <form
                onSubmit={handleSubmit}
                className="flex items-center bg-white border border-stone-200/80 rounded-full p-2 shadow-sm hover:shadow-md transition-all"
            >
                {/* Search Input Container */}
                <div className="flex items-center flex-1 px-4 gap-3">
                    <FiSearch className="text-stone-400 text-lg shrink-0" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search prompts..."
                        className="w-full bg-transparent text-stone-800 placeholder:text-stone-400 text-sm sm:text-base focus:outline-none min-w-0"
                    />
                </div>

                {/* Submit Search Button */}
                <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-stone-900 hover:bg-black text-white rounded-full text-xs sm:text-sm font-medium transition-all shadow-sm shrink-0 active:scale-[0.98]"
                >
                    <span>Search</span>
                </button>
            </form>
        </div>
    );
}