import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FiLock } from 'react-icons/fi';

export default function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center text-stone-900">
                <p>Loading...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center text-stone-900 gap-4">
                <div className="p-4 bg-stone-200 rounded-full">
                    <FiLock className="text-4xl text-stone-600" />
                </div>
                <h2 className="text-2xl font-bold">Please login to view this page</h2>
                <p className="text-stone-500 mb-4">You need an account to access this feature.</p>
                <Link to="/login" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Login Now
                </Link>
            </div>
        );
    }

    return children;
}
