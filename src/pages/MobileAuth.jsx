import Brand from '../components/Brand'
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { startSocialLogin } from '../services/socialAuth';
import continueImg from '../assets/continue.png';

export default function MobileAuth() {
    const navigate = useNavigate();

    return (
        <div className="h-dvh w-full flex flex-col bg-white font-sans text-stone-900 select-none overflow-hidden">

            {/* Top Black Section with Image */}
            <div className="relative h-[45%] w-full bg-black rounded-b-[40px] overflow-hidden">
                <img
                    src={continueImg}
                    alt="Join creators"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Bottom White Section */}
            <div className="flex-1 flex flex-col px-8 pt-8 pb-10 justify-center">
                <Brand className="mb-6" />
                        <h1 className="text-[28px] font-bold tracking-tight text-stone-900 mb-2 leading-tight text-center">
                    Welcome to Areyaai
                </h1>
                <p className="text-sm text-stone-500 mb-10 text-center">
                    Join creators building with better AI prompts.
                </p>

                {/* Buttons */}
                <div className="space-y-4">
                    <button
                        type="button"
                        className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-black hover:bg-stone-900 text-white rounded-xl text-sm font-medium transition-all shadow-md"
                        onClick={() => startSocialLogin('google')}
                    >
                        <FcGoogle className="text-[18px]" />
                        Continue with Google
                    </button>



                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center justify-center py-3.5 px-4 bg-stone-50 hover:bg-stone-100 border border-stone-100 rounded-xl text-sm font-medium text-stone-700 transition-all shadow-sm"
                    >
                        Continue with Email
                    </button>
                </div>
            </div>
        </div>
    );
}
