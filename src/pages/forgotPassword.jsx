import Brand from '../components/Brand'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import forgotPwdImage from '../assets/forgot-pwd.png';
import { useForgotPassword } from '../hooks/useForgotPassword';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const { generateResetLink, isLoading, error, isSent } = useForgotPassword();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await generateResetLink(email);
    };

    return (
        <div className="h-dvh w-full flex bg-[#1a1a1a] text-stone-300 font-sans select-none overflow-hidden">
            {/* Left Side: Form Container */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center bg-white text-stone-900 px-8 sm:px-16 py-8 z-10 shadow-2xl overflow-y-auto">
                <div className="max-w-md w-full mx-auto my-auto animate-fade-in">

                    {!isSent ? (
                        <>
                            <div className="mb-8">
                                <Brand className="mb-6" />
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-4">
                                    Forgot Password?
                                </h1>
                                <p className="text-sm text-stone-500 leading-relaxed">
                                    Enter your email address and we'll send you a link to reset your password.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-start gap-2">
                                    <span>{error}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Example@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3.5 px-4 bg-gradient-to-b from-stone-800 to-black hover:from-black hover:to-black text-white rounded-2xl font-medium text-sm transition-all shadow-lg active:scale-[0.99] border border-stone-900"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Sending..." : "Send Reset Link"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center animate-fade-in py-12">
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-stone-900 mb-3">Check your email</h2>
                            <p className="text-sm text-stone-500 leading-relaxed mb-8">
                                If an account exists for <br/><span className="font-semibold text-stone-700">{email}</span>,<br/> we've sent it a password reset link. It's valid for 15 minutes.
                            </p>
                            <p className="text-xs text-stone-400">
                                Didn't receive the email? Check your spam folder or try again later.
                            </p>
                        </div>
                    )}

                    <div className="mt-8 text-center">
                        <Link to="/login" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                            Back to <span className="text-blue-600 font-medium hover:underline">Login</span>
                        </Link>
                    </div>

                </div>
            </div>

            {/* Right Side: Showcase Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden border-l-2 border-blue-500">
                <img src={forgotPwdImage} alt="Forgot Password" className="w-full h-full object-cover" />
            </div>
        </div>
    );
}
