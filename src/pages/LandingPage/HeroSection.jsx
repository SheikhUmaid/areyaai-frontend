import InstallButton from '../../components/InstallButton'
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function HeroSection() {
    const { user } = useAuth();
    const showcaseImages = [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=600&auto=format&fit=crop"
    ];
    return (
<>
{/* Hero Section */}
            <section className="pt-32 sm:pt-40 pb-0 text-center px-4 overflow-hidden relative">
                <div className="max-w-6xl mx-auto relative z-10">
                    <h1 className="text-[clamp(1.6rem,8.5vw,3rem)] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.03em] text-[#111111] mb-6 leading-[1.05] max-w-5xl mx-auto">
                        Discover AI <span className="text-[#1D4ED8]">Prompts</span>.<br />
                        Make them your own.
                    </h1>
                    <p className="text-base sm:text-lg text-stone-500 max-w-2xl mx-auto mb-10 font-medium tracking-tight">
                        Browse community prompts for <span className="text-stone-700 font-semibold">ChatGPT, Claude, Gemini, Midjourney</span> and more. Save, organize and share your favorite prompts.
                    </p>

                    {/* Hero Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link
                            to="/explore"
                            className="w-full sm:w-auto px-8 py-3.5 bg-[#18181B] hover:bg-black text-white rounded-full font-medium text-sm transition-all shadow-xl shadow-black/10"
                        >
                            Explore prompts
                        </Link>
                        <Link
                            to={user ? "/create-post" : "/login"}
                            className="w-full sm:w-auto px-8 py-3.5 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-stone-800 rounded-full font-medium text-sm transition-all shadow-xs"
                        >
                            Create prompt
                        </Link>
                        <InstallButton />
                    </div>
                </div>

                {/* Hero Grid Image Showcase */}
                <div className="mt-20 relative w-[120vw] md:w-[110vw] lg:w-[105vw] left-1/2 -translate-x-1/2">
                    {/* The Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 pb-20">
                        {showcaseImages.map((img, index) => (
                            <div
                                key={index}
                                className={`w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md group ${index >= 5 ? 'hidden lg:block' : ''}`}
                            >
                                <img
                                    src={img}
                                    loading={index > 4 ? "lazy" : "eager"}
                                    alt=""
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Fade Out Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-[250px] sm:h-[350px] lg:h-[450px] bg-gradient-to-t from-[#FDFDFD] via-[#FDFDFD]/90 via-30% to-transparent pointer-events-none z-30"></div>
                </div>
            </section>
</>
    );
}
