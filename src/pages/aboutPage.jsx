import React from 'react';
import { FiInfo, FiHeart, FiCode, FiAward } from 'react-icons/fi';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
                
                {/* Header */}
                <div className="text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-md shadow-blue-200/50">
                        <FiInfo className="text-xl" />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
                        About PromptLibrary
                    </h1>
                    <p className="text-sm text-stone-500 max-w-lg mx-auto">
                        An open-source library built for prompt engineers, content creators, and developers.
                    </p>
                </div>

                {/* Main Content Card */}
                <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-12 shadow-xs space-y-8">
                    
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-stone-800">Our Mission</h2>
                        <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-normal">
                            Prompting is the new coding. At PromptLibrary, we believe that high-quality, verified prompts should be accessible to everyone. Our platform makes it easy to save, organize, copy, and discover the best prompts for ChatGPT, Midjourney, Claude, Gemini, and other state-of-the-art AI systems.
                        </p>
                    </div>

                    <hr className="border-stone-100" />

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        
                        {/* feature 1 */}
                        <div className="space-y-2">
                            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <FiCode className="text-base" />
                            </div>
                            <h3 className="font-bold text-sm text-stone-800">Prompt Engineering</h3>
                            <p className="text-xs text-stone-500 leading-relaxed">
                                Highly-structured templates designed to squeeze optimal performance out of large language models.
                            </p>
                        </div>

                        {/* feature 2 */}
                        <div className="space-y-2">
                            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                                <FiHeart className="text-base" />
                            </div>
                            <h3 className="font-bold text-sm text-stone-800">Community First</h3>
                            <p className="text-xs text-stone-500 leading-relaxed">
                                Share your prompt structures, get likes, and copy what other creative minds are sharing.
                            </p>
                        </div>

                        {/* feature 3 */}
                        <div className="space-y-2">
                            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <FiAward className="text-base" />
                            </div>
                            <h3 className="font-bold text-sm text-stone-800">Quality Assured</h3>
                            <p className="text-xs text-stone-500 leading-relaxed">
                                Curated and verified prompts that are proven to deliver accurate, cinematic, or creative results.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Footer Section */}
                <div className="text-center text-xs text-stone-400">
                    © 2026 PromptLibrary Inc. Open-sourced under MIT License.
                </div>

            </div>
        </div>
    );
}
