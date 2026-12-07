import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
<>
{/* Top Floating Navbar */}
            <header className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
                <nav className="bg-white/70 backdrop-blur-xl border border-stone-200/40 rounded-full pl-3 pr-2 py-2 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.1)] flex items-center justify-between gap-8 sm:gap-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 pl-2">
                        <div className="w-5 h-5 rounded-full bg-blue-600 shadow-sm shadow-blue-600/40"></div>
                        <span className="font-bold italic tracking-tighter text-lg text-black">Logo</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-7 text-[15px] font-medium text-stone-500">
                        <Link to="/explore" className="hover:text-black transition-colors">Explore</Link>
                        <button 
                            onClick={() => {
                                document.getElementById('browse-categories')?.scrollIntoView({ behavior: 'smooth' });
                            }} 
                            className="hover:text-black transition-colors"
                        >
                            Categories
                        </button>
                        <Link to="/about" className="hover:text-black transition-colors">About</Link>
                    </div>

                    {/* Auth Actions */}
                    <div className="flex items-center gap-2.5">
                        <Link
                            to={isMobile ? "/mobile-auth" : "/login"}
                            className="px-5 py-2 text-[15px] font-medium text-stone-700 bg-white border border-stone-200 rounded-full hover:bg-stone-50 transition-colors shadow-xs"
                        >
                            Login
                        </Link>
                        <Link
                            to={isMobile ? "/mobile-auth" : "/signup"}
                            className="px-6 py-2 text-[15px] font-medium bg-[#1A1A1A] hover:bg-black text-white rounded-full transition-all shadow-md"
                        >
                            Sign Up
                        </Link>
                    </div>
                </nav>
            </header>
</>
    );
}
