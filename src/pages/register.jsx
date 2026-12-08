import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';
import { FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { startSocialLogin } from '../services/socialAuth';
import registerImage from '../assets/register.png';

export default function Register() {
    const navigate = useNavigate();
    const { register, isLoading } = useAuth();
    const [formError, setFormError] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError(null);
        try {
            await register(formData);
            // Optionally navigate to login or explore based on if register auto-logs in
            navigate('/login');
        } catch (error) {
            setFormError(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="h-screen w-full flex bg-[#1a1a1a] text-stone-300 font-sans select-none overflow-hidden">

            {/* Left Side: Registration Form Container */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center bg-white text-stone-900 px-8 sm:px-16 py-4 z-10 shadow-2xl overflow-hidden">



                {/* Form Main Content */}
                <div className="max-w-md w-full mx-auto py-4">
                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-2">
                            Create Your Account
                        </h1>
                        <p className="text-sm text-stone-500">
                            Join creators building with better AI prompts.
                        </p>
                    </div>

                    {formError && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-start gap-2">
                            <FiAlertCircle className="mt-0.5 shrink-0" />
                            <span>{formError}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Full Name */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Example@email.com"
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
                                placeholder="at least 8 characters"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all placeholder:text-stone-400"
                                required
                            />
                        </div>

                        {/* Forgot Password */}
                        <div className="flex justify-end">
                            <a href="#forgot" className="text-xs text-blue-600 font-medium hover:underline">
                                Forgot Password?
                            </a>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3.5 px-4 bg-stone-900 hover:bg-black text-white rounded-xl font-medium text-sm transition-all shadow-lg shadow-stone-900/10 active:scale-[0.99]"
                            disabled={isLoading}
                        >
                            {isLoading ? "Signing Up..." : "Sign Up"}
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
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>

                {/* Empty spacer removed since we changed to justify-center */}
            </div>

            {/* Right Side: Showcase Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden">
                <img src={registerImage} alt="Register Showcase" className="w-full h-full object-cover" />
            </div>

        </div>
    );
}