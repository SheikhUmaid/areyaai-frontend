import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { startSocialLogin, socialLoginErrorMessage } from '../services/socialAuth';
import loginImage from '../assets/login.png';

export default function Login() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();
    const [searchParams] = useSearchParams();
    // A failed Google/Facebook login comes back as /login?error=<code>
    const [formError, setFormError] = useState(() => socialLoginErrorMessage(searchParams.get('error')));

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError(null);
        try {
            await login(formData);
            navigate('/explore');
        } catch (error) {
            setFormError(error.response?.data?.message || error.message);
        }
    };


    return (
        <div className="h-screen w-full flex bg-[#1a1a1a] text-stone-300 font-sans select-none overflow-hidden">

            {/* Left Side: Login Form Container */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between bg-white text-stone-900 px-8 sm:px-16 py-8 z-10 shadow-2xl overflow-y-auto">

                {/* Form Main Content */}
                <div className="max-w-md w-full mx-auto my-auto py-8 animate-fade-in">
                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-2">
                            Login to Your Account
                        </h1>
                        <p className="text-sm text-stone-500">
                            Welcome back! Enter your details to explore AI prompts.
                        </p>
                    </div>

                    {formError && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-start gap-2">
                            <span>{formError}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="example@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>

                        {/* Forgot Password */}
                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-xs text-blue-600 font-medium hover:underline">
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3.5 px-4 bg-stone-900 hover:bg-black text-white rounded-xl font-medium text-sm transition-all shadow-lg shadow-stone-900/10 active:scale-[0.99]"
                            disabled={isLoading}
                            onClick={handleSubmit}
                        >
                            {isLoading ? "Signing In..." : "Sign In"}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6 text-center">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-stone-200"></div>
                        </div>
                        <span className="relative px-4 bg-white text-xs uppercase tracking-widest text-stone-400 font-medium">
                            Or
                        </span>
                    </div>

                    {/* Social Auth Buttons */}
                    <div className="space-y-3">
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl text-sm font-medium text-stone-700 transition-all"
                            onClick={() => startSocialLogin('google')}
                        >
                            <FcGoogle className="text-lg" />
                            Sign in with Google
                        </button>
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl text-sm font-medium text-stone-700 transition-all"
                            onClick={() => startSocialLogin('facebook')}
                        >
                            <FaFacebookF className="text-blue-600 text-base" />
                            Sign in with Facebook
                        </button>
                    </div>

                    {/* Footer Link */}
                    <p className="text-center text-xs text-stone-500 mt-8">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-blue-600 font-semibold hover:underline">
                            Register
                        </Link>
                    </p>
                </div>

                <div></div> {/* Empty spacer for layout symmetry */}
            </div>

            {/* Right Side: Showcase Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden">
                <img src={loginImage} alt="Login Showcase" className="w-full h-full object-cover" />
            </div>

        </div>
    );
}



