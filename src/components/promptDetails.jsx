import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    FiChevronLeft,
    FiHeart,
    FiCopy,
    FiCheck,
    FiBookmark,
    FiAlertCircle,
} from 'react-icons/fi';
import { BsStars, BsCheckCircleFill } from 'react-icons/bs';
import { toast } from 'sonner';
import api from '../services/api';
import { toggleLike, toggleSave, deletePrompt } from '../services/promptService';
import { useAuth } from '../hooks/useAuth';
import { useRelatedPrompts } from '../hooks/useRelatedPrompts';
import ConfirmModal from './ConfirmModal';
import LoginModal from './LoginModal';
import ImageCard from './imageCard';

// â”€â”€ Skeleton loader â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Skeleton() {
    return (
        <div className="h-screen bg-white flex animate-pulse">
            <div className="w-1/2 bg-stone-100" />
            <div className="w-1/2 p-10 space-y-4">
                <div className="h-8 w-8 bg-stone-200 rounded-full" />
                <div className="flex gap-2 mt-6">
                    <div className="h-7 w-24 bg-stone-200 rounded-full" />
                    <div className="h-7 w-24 bg-stone-200 rounded-full" />
                </div>
                <div className="h-8 w-3/4 bg-stone-200 rounded mt-4" />
                <div className="h-48 bg-stone-100 rounded-2xl mt-4" />
                <div className="h-4 w-40 bg-stone-100 rounded mt-4" />
            </div>
        </div>
    );
}

// â”€â”€ Main Component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function PromptDetails() {
    const { id } = useParams();
    return <Details key={id} id={id} />;
}

function Details({ id }) {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { prompts: relatedPrompts, loading: relatedLoading } = useRelatedPrompts(id);

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [copied, setCopied] = useState(false);
    const [saved, setSaved] = useState(false);
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(0);
    const [copiesCount, setCopiesCount] = useState(0);
    const [actionLoading, setActionLoading] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [loginModalMessage, setLoginModalMessage] = useState('');

    useEffect(() => {
        if (!id) return;


        api.get(`/prompts/prompt/${id}`)
            .then((res) => {
                const prompt = res.data.data;
                setData(prompt);
                setLikesCount(prompt.likes || 0);
                setCopiesCount(prompt.copies || 0);
                setLiked(res.data.isLiked || false);
                setSaved(res.data.isSaved || false);
            })
            .catch((err) => {
                console.error('Failed to load prompt:', err);
                setError('Could not load this prompt. It may have been deleted.');
            })
            .finally(() => setLoading(false));
    }, [id]);

    const showToast = (msg, type = 'error') => {
        type === 'success' ? toast.success(msg) : toast.error(msg);
    };

    const handleCopy = async () => {
        if (!user) {
            setLoginModalMessage('You need to log in to copy this prompt.');
            setShowLoginModal(true);
            return;
        }
        if (!data?.promptContent) return;
        try { await navigator.clipboard.writeText(data.promptContent); }
        catch { return showToast("Could not copy. Select the prompt and copy it manually."); }
        setCopied(true);
        setCopiesCount(prev => prev + 1);
        showToast('Copied to clipboard!', 'success');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleLike = async () => {
        if (!user) {
            setLoginModalMessage('You need to log in to like this prompt.');
            setShowLoginModal(true);
            return;
        }
        if (actionLoading) return;
        setActionLoading('like');
        try {
            await toggleLike(id);
            setLiked(prev => !prev);
            setLikesCount(prev => (liked ? prev - 1 : prev + 1));
        } catch {
            showToast('Failed to like. Please try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleSave = async () => {
        if (!user) {
            setLoginModalMessage('You need to log in to save this prompt.');
            setShowLoginModal(true);
            return;
        }
        if (actionLoading) return;
        setActionLoading('save');
        try {
            await toggleSave(id);
            setSaved(prev => !prev);
        } catch {
            showToast('Failed to save. Please try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleDelete = () => setIsDeleteModalOpen(true);

    const confirmDelete = async () => {
        try {
            await deletePrompt(id);
            toast.success('Prompt deleted successfully.');
            navigate('/explore');
        } catch (err) {
            console.error('Delete failed:', err);
            toast.error('Failed to delete prompt.');
        }
    };

    if (loading) return <Skeleton />;

    if (error || !data) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 text-stone-500">
                <FiAlertCircle className="text-4xl text-red-400" />
                <p className="text-sm font-medium">{error || 'Prompt not found.'}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="px-4 py-2 bg-stone-900 text-white rounded-xl text-sm font-medium"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const isOwner = user && data?.userId?._id === user._id;

    return (
        <div className="min-h-screen bg-white font-sans text-stone-900 flex flex-col">

            {/* â”€â”€ Top bar: Back (left) + Owner Actions (right) â”€â”€ */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-stone-100 shrink-0">
                <button
                    onClick={() => navigate(-1)}
                    className="w-9 h-9 flex items-center justify-center bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
                >
                    <FiChevronLeft className="text-lg text-stone-700" />
                </button>

                {isOwner && (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate(`/edit-prompt/${id}`)}
                            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-sm font-semibold transition-all"
                        >
                            Edit
                        </button>
                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-sm font-semibold transition-all"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>

            {/* Main 50/50 split */}
            <div className="flex flex-col lg:flex-row flex-1 min-h-0">

                {/* â”€â”€ Left: Cover Image (sticky) â”€â”€ */}
                <div className="w-full lg:w-1/2 lg:sticky lg:top-0 lg:h-screen flex items-center justify-center bg-stone-50 overflow-hidden">
                    {data.type === 'video' ? (
                        <video
                            src={data.coverImage}
                            className="w-full h-full object-contain"
                            controls
                            autoPlay
                            loop
                            muted
                        />
                    ) : (
                        <img
                            src={data.coverImage}
                            alt={data.promptTitle}
                            className="w-full h-full object-contain"
                        />
                    )}
                </div>

                {/* â”€â”€ Right: Scrollable Details â”€â”€ */}
                <div className="w-full lg:w-1/2 px-6 sm:px-10 py-10 overflow-y-auto">

                    <div className="max-w-xl">

                        {/* Author row */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2.5">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(data.userId?.fullName || 'User')}&background=e7e5e4&color=57534e&size=64`}
                                    alt={data.userId?.fullName}
                                    className="w-9 h-9 rounded-full object-cover"
                                />
                                <div>
                                    <p className="text-sm font-semibold text-stone-900 leading-tight flex items-center gap-1">
                                        {data.userId?.fullName || 'Unknown Creator'}
                                        <BsCheckCircleFill className="text-blue-500 text-xs" />
                                    </p>
                                    <p className="text-xs text-stone-400">{data.userId?.email || ''}</p>
                                </div>
                            </div>

                            {/* Tags only â€” owner actions moved to top bar */}
                            <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-semibold">
                                    <BsStars className="text-amber-500" /> {data.aiTool}
                                </span>
                                <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-semibold">
                                    {data.category}
                                </span>
                            </div>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-4 break-words">
                            {data.promptTitle}
                        </h1>

                        {/* Prompt content (styled as a box) */}
                        <div className="relative mb-6">
                            <div className={`text-sm text-stone-700 leading-relaxed whitespace-pre-line break-words bg-stone-100 p-4 rounded-xl font-mono border border-stone-200 ${!user ? 'blur-sm select-none pointer-events-none' : ''}`}>
                                {data.promptContent}
                            </div>
                            {!user && (
                                <div className="absolute inset-0 flex items-center justify-center rounded-xl">
                                    <span className="text-xs font-semibold text-stone-700 bg-white px-4 py-1.5 rounded-full shadow-md border border-stone-200">
                                        Login to view
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Engagement stats */}
                        <div className="flex items-center gap-5 text-sm text-stone-500 mb-6">
                            <button
                                onClick={handleLike}
                                disabled={actionLoading === 'like'}
                                className={`flex items-center gap-1.5 transition-colors ${liked ? 'text-red-500' : 'hover:text-red-500'} ${actionLoading === 'like' ? 'opacity-50' : ''}`}
                            >
                                <FiHeart className={`text-base ${liked ? 'fill-red-500 text-red-500' : ''}`} />
                                {likesCount.toLocaleString()}
                            </button>
                            <span className="flex items-center gap-1.5">
                                <FiCopy className="text-base" />
                                {copiesCount.toLocaleString()}
                            </span>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleSave}
                                disabled={actionLoading === 'save'}
                                className={`flex items-center gap-2 py-2.5 px-5 rounded-xl font-medium text-sm transition-all border ${
                                    saved
                                        ? 'bg-stone-900 text-white border-stone-900'
                                        : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200 shadow-sm'
                                } ${actionLoading === 'save' ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <FiBookmark className={saved ? 'fill-white' : ''} />
                                {saved ? 'Saved' : 'Save Prompt'}
                            </button>

                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-2 py-2.5 px-5 bg-stone-900 hover:bg-black text-white rounded-xl font-medium text-sm transition-all shadow-md active:scale-[0.99]"
                            >
                                {!user ? (
                                    <>
                                        <FiCopy />
                                        Login to Copy Prompt
                                    </>
                                ) : copied ? (
                                    <><FiCheck className="text-emerald-400" /> Copied!</>
                                ) : (
                                    <><FiCopy /> Copy Prompt</>
                                )}
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            {/* â”€â”€ Related Prompts (full width, below split) â”€â”€ */}
            <div className="px-6 sm:px-10 py-12 border-t border-stone-100">
                <h2 className="text-base font-bold text-stone-900 mb-6">
                    Related Prompts in {data.category}
                </h2>
                {relatedLoading ? (
                    <div className="flex items-center justify-center py-10">
                        <div className="w-6 h-6 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin" />
                    </div>
                ) : relatedPrompts.length > 0 ? (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
                        {relatedPrompts.map((item) => (
                            <div key={item._id} className="mb-4 break-inside-avoid">
                                <ImageCard item={item} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-stone-400">No related prompts found.</p>
                )}
            </div>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Prompt?"
                message="Are you sure you want to delete this prompt? This action cannot be undone."
                confirmText="Yes, Delete Prompt"
            />

            <LoginModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
                message={loginModalMessage}
            />
        </div>
    );
}
