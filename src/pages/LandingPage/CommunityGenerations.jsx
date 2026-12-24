export default function CommunityGenerations() {
    return (
<>
{/* Section: Visual Generations & Testimonials/Footer */}


                {/* Explore Community Generations Header & Image Collage */}
                <div className="max-w-5xl mx-auto text-center px-4 mb-16 sm:mb-28">
                    <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mb-2">
                        Portrait <span className="text-blue-600">inspiration</span>
                    </h2>
                    <p className="text-sm text-stone-500 mb-12">
                        Try a portrait prompt with a different camera angle, lighting setup or color palette.
                    </p>

                    {/* Collage Grid Showcase */}
                    <div className="mx-auto w-full max-w-[1020px] bg-white rounded-[24px] sm:rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden">
                        <div className="flex gap-[2px] h-[75vw] sm:h-[500px] md:h-[600px] bg-white">

                            {/* Col 1 */}
                            <div className="w-1/4 flex flex-col gap-[2px]">
                                <img loading="lazy" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" className="w-full h-[28%] object-cover" alt="community" />
                                <img loading="lazy" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" className="w-full h-[72%] object-cover grayscale brightness-75 contrast-125" alt="community" />
                            </div>

                            {/* Col 2 */}
                            <div className="w-1/4 flex flex-col gap-[2px]">
                                <img loading="lazy" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop" className="w-full h-[28%] object-cover" alt="community" />
                                <img loading="lazy" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop" className="w-full h-[72%] object-cover saturate-150" alt="community" />
                            </div>

                            {/* Col 3 */}
                            <div className="w-1/4 flex flex-col gap-[2px]">
                                <img loading="lazy" src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop" className="w-full h-[28%] object-cover" alt="community" />
                                <img loading="lazy" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop" className="w-full h-[72%] object-cover" alt="community" />
                            </div>

                            {/* Col 4 */}
                            <div className="w-1/4 flex flex-col gap-[2px]">
                                <img loading="lazy" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" className="w-full h-[28%] object-cover" alt="community" />
                                <img loading="lazy" src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop" className="w-full h-[44%] object-cover saturate-150 brightness-75" alt="community" />
                                <img loading="lazy" src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop" className="w-full h-[28%] object-cover" alt="community" />
                            </div>

                        </div>
                    </div>
                </div>
</>
    );
}
