import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
    FiCompass,
    FiSearch,
    FiTrendingUp,
    FiBookmark,
    FiPlusCircle,
    FiUser,
    FiInfo,
    FiLogOut
} from 'react-icons/fi';
import { BsPlusSquare } from 'react-icons/bs';
import ConfirmModal from './ConfirmModal';
import { useState, useEffect } from 'react';

export default function SidebarNav() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Helper function to handle active state styles for navigation items
    const navLinkClasses = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
            ? 'bg-stone-100 text-stone-900 font-semibold shadow-xs'
            : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
        }`;

    return (
        <aside className="w-64 min-h-screen bg-white border-r border-stone-200 flex flex-col justify-between p-5 font-sans select-none">

            {/* Top Section: Logo & Main Navigation */}
            <div>
                {/* Logo */}
                <div className="flex items-center gap-2.5 px-3 mb-8">
                    <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/30">
                        {/* Optional inner detail or icon representation for logo */}
                    </div>
                    <span className="text-xl font-black italic tracking-tight text-stone-900">
                        Logo
                    </span>
                </div>

                {/* Main Links */}
                <nav className="space-y-1">
                    <NavLink to="/explore" className={navLinkClasses}>
                        <FiCompass className="text-lg" /> Explore
                    </NavLink>
                    <NavLink to="/search" className={navLinkClasses}>
                        <FiSearch className="text-lg" /> Search
                    </NavLink>
                    <NavLink to="/trending" className={navLinkClasses}>
                        <FiTrendingUp className="text-lg" /> Trending
                    </NavLink>
                    <NavLink to="/saved" className={navLinkClasses}>
                        <FiBookmark className="text-lg" /> Saved
                    </NavLink>
                </nav>

                {/* User Section Header & Links */}
                <div className="mt-8">
                    <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
                        User
                    </div>
                    <nav className="space-y-1">
                        <NavLink to="/publish" className={navLinkClasses}>
                            <FiPlusCircle className="text-lg" /> Publish Prompt
                        </NavLink>
                        <NavLink to="/profile" className={navLinkClasses}>
                            <FiUser className="text-lg" /> Profile
                        </NavLink>
                    </nav>
                </div>

                {/* Publish Prompt Button */}
                <div className="mt-6 px-1">
                    <NavLink
                        to="/publish"
                        className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-b from-stone-900 to-black hover:from-black hover:to-stone-900 text-white rounded-2xl font-medium text-sm transition-all shadow-lg shadow-stone-900/20 active:scale-[0.99]"
                    >
                        <span>Publish Prompt</span>
                        <BsPlusSquare className="text-base text-stone-300" />
                    </NavLink>
                </div>
            </div>

            {/* Bottom Section: About & Logout */}
            <div className="space-y-3 pt-4 border-t border-stone-100">
                {/* About Link */}
                <NavLink to="/about" className={navLinkClasses}>
                    <FiInfo className="text-lg" /> About PromptLibrary
                </NavLink>

                {/* Logout or Login Button based on Auth state */}
                {user ? (
                    <button
                        onClick={(e) => { e.stopPropagation(); setIsLogoutModalOpen(true); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 bg-red-50/60 hover:bg-red-100/70 transition-all cursor-pointer"
                    >
                        <FiLogOut className="text-lg" /> Logout
                    </button>
                ) : (
                    <NavLink
                    to={isMobile ? "/mobile-auth" : "/login"}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-600 bg-blue-50/60 hover:bg-blue-100/70 transition-all cursor-pointer"
                    >
                        <FiUser className="text-lg" /> Login
                    </NavLink>
                )}
            </div>

            <ConfirmModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={async () => {
                    setIsLogoutModalOpen(false);
                    await logout();
                    navigate('/login');
                }}
                title="Log Out"
                message="Are you sure you want to log out?"
                confirmText="Log Out"
            />
        </aside>
    );
}