import Brand from '../components/Brand'
import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import forgotPwdImage from '../assets/forgot-pwd.png';
import { useResetPassword } from '../hooks/useResetPassword';

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const token = searchParams.get('token');
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { resetPassword, isLoading, error, setError, successMessage } = useResetPassword();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const success = await resetPassword(id, token, password);
        if (success) {
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        }
    };

    if (!id || !token) {
        return (
            <div className="h-dvh w-full flex items-center justify-center bg-[#1a1a1a] text-stone-300">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
                    <h2 className="text-2xl font-bold text-stone-900 mb-4">Invalid Link</h2>
                    <p className="text-stone-500 mb-6">This password reset link is invalid or is missing parameters.</p>
                    <Link to="/forgot-password" className="text-blue-600 hover:underline font-medium">Request a new link</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="h-dvh w-full flex bg-[#1a1a1a] text-stone-300 font-sans select-none overflow-hidden">
            {/* Left Side: Form Container */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center bg-white text-stone-900 px-8 sm:px-16 py-8 z-10 shadow-2xl overflow-y-auto">
                <div className="max-w-md w-full mx-auto my-auto animate-fade-in">

                    {!successMessage ? (
                        <>
                            <div className="mb-8">
                                <Brand className="mb-6" />
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-4">
                                    Set New Password
                                </h1>
                                <p className="text-sm text-stone-500 leading-relaxed">
                                    Please enter your new password below.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-start gap-2">
                                    <span>{error}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                        New Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password" autoComplete="current-password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                        required
                                        minLength={6}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                        required
                                        minLength={6}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3.5 px-4 bg-gradient-to-b from-stone-800 to-black hover:from-black hover:to-black text-white rounded-2xl font-medium text-sm transition-all shadow-lg active:scale-[0.99] border border-stone-900 mt-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Resetting..." : "Reset Password"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center animate-fade-in py-12">
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-stone-900 mb-3">All Done!</h2>
                            <p className="text-sm text-stone-500 leading-relaxed mb-8">
                                {successMessage} <br />Redirecting to login...
                            </p>
                        </div>
                    )}

                </div>
            </div>

            {/* Right Side: Showcase Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden border-l-2 border-blue-500">
                <img src={forgotPwdImage} alt="Reset Password" className="w-full h-full object-cover" />
            </div>
        </div>
    );
}
