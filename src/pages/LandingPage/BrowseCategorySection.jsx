import React from "react";
import { Link } from "react-router-dom";
import { Home, RotateCcw, Heart, Compass, Folder, Sparkles } from "lucide-react";

import chatgptIcon from "../../assets/icons/chatgpt.png";
import geminiIcon from "../../assets/icons/gemini.png";
import midjourneyIcon from "../../assets/icons/midjourney.png";
import fluxIcon from "../../assets/icons/flux.png";
import kreaIcon from "../../assets/icons/krea.png";
import veoIcon from "../../assets/icons/veo.png";
import runwayIcon from "../../assets/icons/runway.png";
import klingIcon from "../../assets/icons/kling.png";
import heygenIcon from "../../assets/icons/heygen.png";

export default function BrowseCategorySection() {
    return (
        <>
            {/* Section: Browse by Category */}
            <section id="browse-categories" className="py-24 px-4 bg-[#FAFAFA] overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* Left Column: Heading & Description */}
                    <div className="lg:col-span-7 space-y-8 relative z-10">
                        <div className="space-y-3">
                            <h2 className="text-[56px] sm:text-[72px] font-bold tracking-tighter text-[#111111] leading-none">
                                Browse by <span className="text-[#1534AA]">Category</span>
                            </h2>
                            <p className="text-[13px] font-medium text-[#888888]">
                                Find the right prompts for coding, marketing, design, writing, and more.
                            </p>
                        </div>

                        <p className="text-[26px] sm:text-[34px] font-serif leading-[1.25] tracking-tight max-w-2xl">
                            <span className="text-[#888888]">Explore </span>
                            <span className="text-[#111111] font-medium">professionally organized prompt categories</span>
                            <span className="text-[#888888]"> to discover the perfect prompt for </span>
                            <span className="text-[#111111] font-medium">design, marketing, branding, video creation</span>
                            <span className="text-[#888888]">, and more.</span>
                        </p>

                        <div className="pt-2">
                            <Link
                                to="/explore"
                                className="inline-block px-10 py-4 bg-[#18181B] hover:bg-black text-white rounded-full font-semibold text-[15px] transition-all shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
                            >
                                Explore Prompts
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Floating Category Pills Graphic */}
                    <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-16 lg:mt-0 pb-6">
                        <div className="flex flex-col gap-1.5 w-full max-w-[330px] transform -rotate-[9deg] translate-x-10 sm:translate-x-14 z-0">
                            {[
                                { name: "All", color: "bg-[#8B5CF6] text-white", icon: "❖", offset: "translate-x-0" },
                                { name: "Ads & Product", color: "bg-[#F97316] text-white", icon: "⌗", offset: "-translate-x-2" },
                                { name: "Brand & Logo", color: "bg-[#3B82F6] text-white", icon: "✦", offset: "-translate-x-4" },
                                { name: "Videos", color: "bg-[#EC4899] text-white", icon: "▶", offset: "-translate-x-6" },
                                { name: "Illustration & 3D", color: "bg-[#06B6D4] text-white", icon: "✧", offset: "-translate-x-8" },
                                { name: "Posters & Visuals", color: "bg-[#FBBF24] text-white", icon: "⚲", offset: "-translate-x-10" },
                                { name: "Portraits", color: "bg-[#D946EF] text-white", icon: "✿", offset: "-translate-x-12" },
                                { name: "Storyboard & Characters", color: "bg-[#F43F5E] text-white", icon: "✎", offset: "-translate-x-14" },
                                { name: "Wallpaper", color: "bg-[#10B981] text-white", icon: "⎈", offset: "-translate-x-16" },
                            ].map((cat, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-center gap-3.5 px-3.5 py-2 bg-white rounded-full border border-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.16)] hover:-translate-y-1 transition-transform cursor-pointer ${cat.offset} w-full`}
                                >
                                    <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[14px] shadow-inner ${cat.color}`}>
                                        {cat.icon}
                                    </div>
                                    <span className="text-[14px] font-medium text-[#111111] whitespace-nowrap">
                                        {cat.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Grid Showcase & AI Tools Badges */}
                <div className="max-w-6xl mx-auto mt-28">

                    {/* Prompt Preview Layout Mockup Card */}
                    <div className="max-w-5xl mx-auto h-[75vh] bg-white border border-stone-200/70 rounded-[32px] p-4 sm:p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] mb-12 relative overflow-hidden">
                        
                        {/* Top Filters */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 px-1">
                            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto no-scrollbar">
                                <button className="px-4 py-1.5 bg-stone-100 text-stone-800 rounded-full text-xs font-semibold whitespace-nowrap">All</button>
                                <button className="px-3.5 py-1.5 bg-white text-stone-600 rounded-full text-xs font-medium flex items-center gap-1.5 border border-stone-200 whitespace-nowrap hover:bg-stone-50 transition-colors">
                                    <img src={chatgptIcon} className="w-3.5 h-3.5 object-contain opacity-70" alt="gpt" /> 
                                    GPT Image
                                </button>
                                <button className="px-3.5 py-1.5 bg-white text-stone-600 rounded-full text-xs font-medium flex items-center gap-1.5 border border-stone-200 whitespace-nowrap hover:bg-stone-50 transition-colors">
                                    <Sparkles size={14} className="text-stone-400"/> 
                                    Seedance
                                </button>
                                <button className="px-3.5 py-1.5 bg-white text-stone-600 rounded-full text-xs font-medium flex items-center gap-1.5 border border-stone-200 whitespace-nowrap hover:bg-stone-50 transition-colors">
                                    <img src={midjourneyIcon} className="w-3.5 h-3.5 object-contain opacity-70" alt="mj" /> 
                                    Midjourney
                                </button>
                            </div>
                            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-full shrink-0">
                                <button className="px-4 py-1 bg-white text-stone-900 rounded-full text-[11px] font-semibold shadow-sm">Featured</button>
                                <button className="px-4 py-1 text-stone-500 rounded-full text-[11px] font-medium hover:text-stone-900 transition-colors">Newest</button>
                                <button className="px-4 py-1 text-stone-500 rounded-full text-[11px] font-medium hover:text-stone-900 transition-colors">Popular</button>
                            </div>
                        </div>

                        {/* Masonry Grid */}
                        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4 pb-20 px-1">
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-1" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-2" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-3" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-4" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-5" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-6" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-7" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-8" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow hidden sm:block">
                                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-9" />
                            </div>
                            <div className="break-inside-avoid rounded-2xl bg-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow hidden lg:block">
                                <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop" className="w-full h-auto object-cover" alt="masonry-10" />
                            </div>
                        </div>

                        {/* Bottom Floating Toolbar */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/80 backdrop-blur-xl px-2 py-1.5 rounded-full shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] border border-stone-200/60 z-20">
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-700 bg-stone-100 transition-colors">
                                <Home size={18} strokeWidth={2.2} />
                            </button>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-50 transition-colors">
                                <RotateCcw size={18} strokeWidth={2.2} />
                            </button>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-50 transition-colors">
                                <Heart size={18} strokeWidth={2.2} />
                            </button>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-50 transition-colors">
                                <Compass size={18} strokeWidth={2.2} />
                            </button>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-50 transition-colors">
                                <Folder size={18} strokeWidth={2.2} />
                            </button>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-50 transition-colors">
                                <Sparkles size={18} strokeWidth={2.2} />
                            </button>
                        </div>
                    </div>

                    {/* AI Tool Support Badges Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

                        {/* ChatGPT Badge (Highlighted) */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-[#0D6EFD] text-white rounded-[20px] shadow-lg shadow-blue-500/20">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center shadow-inner">
                                <img src={chatgptIcon} alt="ChatGPT" className="w-6 h-6 object-contain" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold tracking-tight">ChatGPT</h4>
                                <p className="text-[10px] text-blue-100 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Gemini Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center border border-stone-100">
                                <img src={geminiIcon} alt="Gemini" className="w-6 h-6 object-contain" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Gemini</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Midjourney Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden border border-stone-200/50 shadow-inner">
                                <img src={midjourneyIcon} alt="Midjourney" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Midjourney</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* FLUX Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden border border-stone-200/50 shadow-inner">
                                <img src={fluxIcon} alt="FLUX" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">FLUX</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Krea AI Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden border border-stone-200/50 shadow-inner">
                                <img src={kreaIcon} alt="Krea AI" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Krea AI</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Veo Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-black flex items-center justify-center shadow-inner">
                                <img src={veoIcon} alt="Veo" className="w-6 h-6 object-contain brightness-0 invert" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Veo</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Runway Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden border border-stone-200/50 shadow-inner">
                                <img src={runwayIcon} alt="Runway" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Runway</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* Kling AI Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden border border-stone-200/50 shadow-inner">
                                <img src={klingIcon} alt="Kling AI" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">Kling AI</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                        {/* HeyGen Badge */}
                        <div className="flex items-center gap-3.5 p-3.5 bg-stone-50 border border-stone-200/80 rounded-[20px] shadow-sm hover:shadow-md transition-shadow col-span-2 sm:col-span-1">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-white flex items-center justify-center border border-stone-100">
                                <img src={heygenIcon} alt="HeyGen" className="w-6 h-6 object-contain" />
                            </div>
                            <div>
                                <h4 className="text-[13px] font-bold text-stone-800 tracking-tight">HeyGen</h4>
                                <p className="text-[10px] text-stone-400 font-medium">12,540+ Prompts</p>
                            </div>
                        </div>

                    </div>

                </div>

            </section>
        </>
    );
}
