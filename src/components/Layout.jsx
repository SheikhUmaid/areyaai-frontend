import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import SidebarNav from './sideNavBar';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Layout() {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-stone-50 text-stone-900 font-sans">
            {/* Desktop Sidebar (Sticky left) */}
            <div className="hidden md:block w-64 shrink-0">
                <div className="sticky top-0 h-screen">
                    <SidebarNav />
                </div>
            </div>

            {/* Mobile Sidebar Drawer Overlay */}
            {isMobileOpen && (
                <div className="fixed inset-0 z-50 md:hidden flex justify-end">
                    {/* Backdrop */}
                    <div 
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity" 
                        onClick={() => setIsMobileOpen(false)}
                    />
                    
                    {/* Drawer Content - slides in from right */}
                    <div className="relative flex w-64 max-w-xs flex-col bg-white h-full shadow-2xl animate-slide-in">
                        <div className="absolute top-4 right-4 z-10">
                            <button 
                                onClick={() => setIsMobileOpen(false)}
                                className="p-2 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors"
                            >
                                <FiX className="text-xl" />
                            </button>
                        </div>
                        <div className="h-full overflow-y-auto" onClick={() => setIsMobileOpen(false)}>
                            <SidebarNav />
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Header Bar */}
                <header className="md:hidden sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/30"></div>
                        <span className="text-lg font-black italic tracking-tight text-stone-900">Logo</span>
                    </Link>
                    <button 
                        onClick={() => setIsMobileOpen(true)}
                        className="p-2 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors border border-stone-200 bg-white shadow-xs"
                    >
                        <FiMenu className="text-xl" />
                    </button>
                </header>

                {/* Page Content Outlet */}
                <main className="flex-1 min-h-screen">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
