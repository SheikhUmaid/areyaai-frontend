import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ onSearch, searchTerm }) {
    const handleSubmit = event => event.preventDefault();

    return (
        <div className="w-full max-w-4xl mx-auto px-4">
            <form
                onSubmit={handleSubmit}
                className="flex items-center bg-white border border-stone-200/80 rounded-full p-2 shadow-sm hover:shadow-md transition-all"
            >
                {/* Search Input Container */}
                <div className="flex min-w-0 items-center flex-1 px-4 gap-3">
                    <FiSearch className="text-stone-400 text-lg shrink-0" />
                    <input
                        type="search" aria-label="Search prompts" maxLength={150}
                        value={searchTerm}
                        onChange={(e) => onSearch(e.target.value)}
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
