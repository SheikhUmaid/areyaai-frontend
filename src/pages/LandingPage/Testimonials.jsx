import React from "react";

const TestimonialCard = () => (
    <div className="w-[340px] shrink-0 bg-stone-50 border border-stone-100 rounded-[20px] p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-stone-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="author" className="w-full h-full object-cover" />
            </div>
            <div>
                <h4 className="text-[13px] font-bold text-stone-900 tracking-tight">Rahul Sharma</h4>
                <p className="text-[11px] text-stone-400 font-medium">Designer</p>
            </div>
        </div>
        <p className="text-[12px] text-stone-400 leading-[1.6]">
            See exactly how Cap works, contribute features you need, or self-host for complete control. Join a community of builders who believe great tools should be transparent, extensible, and respect their users.
        </p>
    </div>
);

export default function Testimonials() {
    return (
        <>
            {/* Loved By Builders, Trusted By Teams Section */}
            <div className="w-full pt-16 pb-12">
                <div className="max-w-6xl mx-auto text-center px-4">
                    <h2 className="text-[40px] sm:text-[56px] font-bold tracking-tight text-stone-900 mb-4 leading-none">
                        Loved By Builders, Trusted By Teams
                    </h2>
                    <p className="text-stone-500 text-[15px] font-medium max-w-lg mx-auto mb-16">
                        Join thousands who've made Cap their daily driver for visual communication.
                    </p>
                </div>

                {/* Testimonial Cards Marquee Rows */}
                <div className="relative w-full overflow-hidden pb-10">
                    
                    {/* Fade Gradients */}
                    <div className="absolute inset-y-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10 pointer-events-none"></div>

                    <div className="flex flex-col gap-4">
                        {/* Row 1 */}
                        <div className="flex gap-4 w-max -translate-x-12 sm:-translate-x-24">
                            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                                <TestimonialCard key={`r1-${item}`} />
                            ))}
                        </div>
                        
                        {/* Row 2 */}
                        <div className="flex gap-4 w-max -translate-x-4 sm:-translate-x-8">
                            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                                <TestimonialCard key={`r2-${item}`} />
                            ))}
                        </div>

                        {/* Row 3 */}
                        <div className="flex gap-4 w-max -translate-x-20 sm:-translate-x-40">
                            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                                <TestimonialCard key={`r3-${item}`} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

