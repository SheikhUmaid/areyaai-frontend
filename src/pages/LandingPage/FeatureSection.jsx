import React from "react";
import { Hand } from "lucide-react";
import { FiSearch, FiFileText, FiCopy } from "react-icons/fi";
import { BsStars } from "react-icons/bs";

export default function FeatureSection() {
    return (
<>
{/* Feature Section: Your Home for Every AI Prompt */}
            <section className="py-24 px-4 bg-[#FDFDFD]">
                <div className="max-w-5xl mx-auto text-center mb-16">
                    <h2 className="text-4xl sm:text-[44px] font-semibold tracking-[-0.03em] text-[#111111] mb-5">
                        Your Home for Every AI <span className="text-[#991B1B] relative inline-block drop-shadow-md">
                            Prompt
                        </span>
                    </h2>
                    <p className="text-[#888888] font-medium tracking-tight text-[17px]">
                        Explore high-quality prompts for today's leading AI tools.
                    </p>
                </div>

                {/* Interactive UI Mockup Card Container */}
                <div className="w-full max-w-[1160px] mx-auto bg-[#F4F4F5] rounded-[2.5rem] px-6 pt-10 pb-6 sm:px-20 sm:pt-16 sm:pb-10 relative overflow-hidden flex flex-col items-center justify-center min-h-[730px] shadow-sm">zz
                    {/* Main interface */}
                    <div className="relative w-full max-w-[780px] mt-24 sm:mt-16 z-10">

                        {/* Impact Popover */}
                        <div className="absolute -top-[175px] left-[28%] w-[260px] bg-white rounded-2xl p-5 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.08)] z-30 border border-stone-100">

                            <div className="flex justify-between items-center mb-4 text-[#7059F6]">
                                <div className="flex items-center gap-1.5 font-semibold text-[17px]">
                                    <span className="text-xl">⊕</span>
                                    Impact
                                </div>

                                <span className="bg-[#EBE5FD] text-[#7059F6] text-sm font-bold px-2.5 py-1 rounded-md">
                                    46
                                </span>
                            </div>

                            <div className="h-0.5 w-full bg-[#EBE5FD] rounded-full mb-5 relative">
                                <div className="absolute left-0 top-0 h-full w-[46%] bg-[#7059F6] rounded-full" />

                                <div className="absolute left-[46%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-5 bg-white border-2 border-[#7059F6] rounded flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-[#7059F6] rounded-[1px] opacity-20" />
                                </div>
                            </div>

                            <p className="text-[11px] text-[#888888] leading-[1.6] mb-4">
                                Change the impact of this exact word in your prompt, the AI will make it more impactful in the generation.
                            </p>

                            <button className="w-full py-2.5 bg-[#EBE5FD] text-[#7059F6] rounded-xl text-[14px] font-semibold hover:bg-[#E0D4FC] transition-colors">
                                Save
                            </button>

                            {/* Pointer */}
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-stone-100 rotate-45" />
                        </div>


                        {/* Dropdown */}
                        <div className="absolute -top-[170px] right-[-25px] flex flex-col gap-2 z-20">

                            {/* Earphones */}
                            <div className="px-5 py-2.5 bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] rounded-xl text-[16px] font-medium shadow-sm min-w-[165px]">
                                Earphones
                            </div>


                            {/* Speakers */}
                            <div className="px-5 py-2.5 bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA] rounded-xl text-[16px] font-medium shadow-[0_3px_0_0_#FCA5A5] min-w-[165px] relative scale-105">
                                Speakers

                                {/* Hand cursor */}
                                <Hand
                                    size={22}
                                    strokeWidth={1.5}
                                    className="absolute -right-3 -bottom-4 z-40 text-black fill-white drop-shadow-md"
                                />
                            </div>


                            {/* Airpods */}
                            <div className="px-5 py-2.5 bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD] rounded-xl text-[16px] font-medium shadow-sm min-w-[165px] relative">
                                Airpods

                                {/* Pointer */}
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#E0F2FE] border-b border-r border-[#BAE6FD] rotate-45" />
                            </div>

                        </div>


                        {/* Main Prompt Box */}
                        <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] relative z-10 w-full border border-stone-100/50">

                            {/* Line 1 */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-[18px] font-medium text-black leading-relaxed">

                                <span>
                                    Generate a
                                </span>

                                <span className="px-3.5 py-1.5 bg-[#FFC5D3] text-black rounded-xl">
                                    fish
                                </span>

                                <span>
                                    listening to
                                </span>

                                {/* Tilted Spotify */}
                                <span className="px-3.5 py-1.5 border-[1.5px] border-dashed border-stone-400 rounded-xl bg-transparent -rotate-2">
                                    spotify
                                </span>

                                <span>
                                    with
                                </span>

                                {/* Tilted Headphones */}
                                <span className="px-3.5 py-1.5 border-[1.5px] border-dashed border-stone-400 rounded-xl bg-transparent rotate-2">
                                    headphones
                                </span>

                            </div>


                            {/* Line 2 */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-4 mt-5 text-[16px] font-medium text-black">

                                <span className="px-3.5 py-1.5 bg-[#FDE68A] rounded-xl">
                                    Illustrated
                                </span>

                                <span className="text-xl leading-none -mt-2">
                                    ,
                                </span>

                                <span className="px-3.5 py-1.5 bg-[#FECACA] rounded-xl shadow-[0_2px_0_0_#FCA5A5]">
                                    drawing
                                </span>

                                <span className="text-xl leading-none -mt-2">
                                    ,
                                </span>

                                <span className="px-3.5 py-1.5 bg-[#D9F99D] rounded-xl">
                                    children book
                                </span>

                                <span className="text-xl leading-none -mt-2">
                                    ,
                                </span>

                                <span>
                                    draw with
                                </span>

                                <span className="px-3.5 py-1.5 bg-[#E5E7EB] rounded-xl">
                                    H2 Pencils
                                </span>

                            </div>


                            {/* Line 3 */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-4 mt-4 text-[16px] font-medium text-black">

                                <span className="px-3.5 py-1.5 bg-[#BFDBFE] rounded-xl flex items-center gap-1.5">
                                    HQ

                                    <span className="text-xs opacity-70">
                                        ⚙
                                    </span>
                                </span>

                                <span className="font-semibold">
                                    &
                                </span>

                                {/* Messy */}
                                <span className="px-3.5 py-1.5 bg-[#C4B5FD] rounded-xl relative shadow-[0_3px_0_0_#A78BFA]">
                                    messy

                                    {/* Hand cursor */}
                                    <Hand
                                        size={22}
                                        strokeWidth={1.5}
                                        className="absolute -bottom-5 -right-3 z-40 text-black fill-white drop-shadow-sm"
                                    />
                                </span>

                            </div>

                        </div>


                        {/* Bottom Actions */}
                        <div className="mt-8 flex justify-between items-start">

                            {/* Edit / Impact */}
                            <div className="flex bg-white rounded-xl shadow-[0_8px_20px_-8px_rgba(0,0,0,0.08)] border border-stone-100 overflow-hidden divide-x divide-stone-100 ml-6">

                                <button className="flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-stone-600 hover:bg-stone-50 transition-colors">
                                    <span className="text-base opacity-60">
                                        ✎
                                    </span>
                                    Edit
                                </button>

                                <button className="flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-stone-600 hover:bg-stone-50 transition-colors">
                                    <span className="text-base opacity-60">
                                        ⊞
                                    </span>
                                    Impact
                                </button>

                            </div>


                            {/* Regenerate */}
                            <button className="px-10 py-4 bg-[#7B52FE] hover:bg-[#6841EC] text-white rounded-[14px] font-semibold text-[16px] shadow-[0_8px_20px_-6px_rgba(123,82,254,0.6)] transition-all">
                                Regenerate
                            </button>

                        </div>

                    </div>

                </div>

                {/* Step-by-Step Footer Cards */}
                <div className="max-w-[1050px] mx-auto mt-24 grid grid-cols-1 md:flex items-center justify-between gap-3 px-4">
                    {/* Step 01 */}
                    <div className="bg-white border border-stone-100 rounded-[20px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-4 w-full md:w-[240px] shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[#F5F3FF] text-[#8B5CF6] flex items-center justify-center shrink-0 text-xl shadow-inner">
                            <FiSearch />
                        </div>
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <span className="bg-[#F5F3FF] text-[#8B5CF6] text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">01</span>
                                <span className="text-[13px] font-bold text-[#111111]">Search</span>
                            </div>
                            <p className="text-[11px] text-stone-400 font-medium leading-tight">Find the perfect prompt from our library.</p>
                        </div>
                    </div>

                    <div className="hidden md:block text-stone-300 font-light text-xl">→</div>

                    {/* Step 02 */}
                    <div className="bg-white border border-stone-100 rounded-[20px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-4 w-full md:w-[240px] shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0 text-xl shadow-inner">
                            <FiFileText />
                        </div>
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <span className="bg-[#EFF6FF] text-[#3B82F6] text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">02</span>
                                <span className="text-[13px] font-bold text-[#111111]">Open Prompt</span>
                            </div>
                            <p className="text-[11px] text-stone-400 font-medium leading-tight">Open the prompt to view all the details.</p>
                        </div>
                    </div>

                    <div className="hidden md:block text-stone-300 font-light text-xl">→</div>

                    {/* Step 03 */}
                    <div className="bg-white border border-stone-100 rounded-[20px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-4 w-full md:w-[240px] shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0 text-xl shadow-inner">
                            <FiCopy />
                        </div>
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <span className="bg-[#ECFDF5] text-[#10B981] text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">03</span>
                                <span className="text-[13px] font-bold text-[#111111]">Copy</span>
                            </div>
                            <p className="text-[11px] text-stone-400 font-medium leading-tight">Copy the prompt with one click.</p>
                        </div>
                    </div>

                    <div className="hidden md:block text-stone-300 font-light text-xl">→</div>

                    {/* Step 04 */}
                    <div className="bg-white border border-stone-100 rounded-[20px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-4 w-full md:w-[240px] shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[#FFF7ED] text-[#F97316] flex items-center justify-center shrink-0 text-xl shadow-inner">
                            <BsStars />
                        </div>
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <span className="bg-[#FFF7ED] text-[#F97316] text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">04</span>
                                <span className="text-[13px] font-bold text-[#111111]">Use in AI</span>
                            </div>
                            <p className="text-[11px] text-stone-400 font-medium leading-tight">Paste the prompt in your AI tool and get results.</p>
                        </div>
                    </div>
                </div>
            </section>
</>
    );
}
