import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Link } from 'react-router-dom';
import { FiX, FiLock } from 'react-icons/fi';

export default function LoginModal({ isOpen, onClose, message = "You need to log in to perform this action." }) {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (!isOpen) return null;

    const modalContent = (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-xl flex flex-col p-6 text-center animate-slide-in">
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 transition-colors"
                >
                    <FiX className="text-xl" />
                </button>

                <div className="flex justify-center mb-4 mt-2">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                        <FiLock className="text-2xl" />
                    </div>
                </div>

                <h3 className="text-xl font-bold text-stone-900 mb-2">Login Required</h3>
                <p className="text-stone-500 text-sm mb-6">
                    {message}
                </p>

                <div className="flex flex-row gap-3">
                    <button 
                        onClick={onClose}
                        className="flex-1 py-2.5 bg-stone-100 text-stone-700 rounded-xl font-medium hover:bg-stone-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <Link 
                        to={isMobile ? "/mobile-auth" : "/login"}
                        className="flex-1 py-2.5 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-colors block text-center"
                    >
                        Log In
                    </Link>
                </div>
            </div>
        </div>
    );

    return ReactDOM.createPortal(modalContent, document.body);
}
