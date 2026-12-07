import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiBookmark } from "react-icons/fi";
import { toggleLike, toggleSave, fetchPromptById } from '../services/promptService';
import { useAuth } from '../hooks/useAuth';
import LoginModal from './LoginModal';

// Persist liked state per user+prompt in localStorage
function getLikeKey(userId, promptId) {
    return `liked__${userId}__${promptId}`;
}

function getIsLiked(userId, promptId) {
    if (!userId) return false;
    return localStorage.getItem(getLikeKey(userId, promptId)) === 'true';
}

function setIsLiked(userId, promptId, value) {
    if (!userId) return;
    localStorage.setItem(getLikeKey(userId, promptId), String(value));
}

// Persist saved state per user+prompt in localStorage
function getSaveKey(userId, promptId) {
    return `saved__${userId}__${promptId}`;
}

function getIsSaved(userId, promptId, initialSaved = false) {
    if (!userId) return false;
    const stored = localStorage.getItem(getSaveKey(userId, promptId));
    if (stored !== null) return stored === 'true';
    return initialSaved; // fallback to prop if no localStorage entry yet
}

function setIsSaved(userId, promptId, value) {
    if (!userId) return;
    localStorage.setItem(getSaveKey(userId, promptId), String(value));
}

function ImageCard({ item, onToast, initialSaved = false }) {
    const { user } = useAuth();

    const [localItem, setLocalItem] = useState(item);
    const [liked, setLiked] = useState(() => getIsLiked(user?._id, localItem._id));
    const [saved, setSaved] = useState(() => getIsSaved(user?._id, localItem._id, initialSaved));
    const [likeCount, setLikeCount] = useState(localItem.likes || 0);
    const [actionLoading, setActionLoading] = useState(null); // 'like' | 'save' | null
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [loginModalMessage, setLoginModalMessage] = useState("");

    // Re-sync localItem if prop changes
    useEffect(() => {
        setLocalItem(item);
    }, [item]);

    // Poll if isDone is false
    useEffect(() => {
        let intervalId;
        if (localItem && localItem.isDone === false) {
            intervalId = setInterval(async () => {
                try {
                    const res = await fetchPromptById(localItem._id);
                    if (res && res.success && res.data) {
                        const updatedPrompt = res.data;
                        if (updatedPrompt.isDone) {
                            setLocalItem(updatedPrompt);
                            clearInterval(intervalId);
                        }
                    }
                } catch (err) {
                    console.error("Failed to poll prompt status:", err);
                }
            }, 3000);
        }
        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [localItem]);

    // Re-sync liked/saved state if user changes (e.g. logout/login)
    useEffect(() => {
        setLiked(getIsLiked(user?._id, localItem._id));
        setSaved(getIsSaved(user?._id, localItem._id, initialSaved));
    }, [user?._id, localItem._id, initialSaved]);

    const badgeText = localItem.aiTool || "AI";
    const aspectClass = localItem.aspect || "aspect-auto";

    const handleLike = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (actionLoading) return;

        if (!user) {
            setLoginModalMessage("You need to log in to like this prompt.");
            setShowLoginModal(true);
            return;
        }

        setActionLoading('like');
        try {
            const res = await toggleLike(localItem._id);
            const nowLiked = res?.isLiked === true;
            setLiked(nowLiked);
            setIsLiked(user._id, localItem._id, nowLiked);
            setLikeCount((prev) => Math.max(0, nowLiked ? prev + 1 : prev - 1));
        } catch (err) {
            console.error('Failed to toggle like:', err);
            onToast?.('Something went wrong. Please try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (actionLoading) return;

        if (!user) {
            setLoginModalMessage("You need to log in to save this prompt.");
            setShowLoginModal(true);
            return;
        }

        setActionLoading('save');
        try {
            const res = await toggleSave(localItem._id);
            const nowSaved = res?.isSaved === true;
            setSaved(nowSaved);
            setIsSaved(user._id, localItem._id, nowSaved);
        } catch (err) {
            console.error('Failed to toggle save:', err);
            onToast?.('Something went wrong. Please try again.');
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <Link
            to={`/prompt/${localItem._id}`}
            className="block group relative rounded-2xl mb-4 break-inside-avoid overflow-hidden bg-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
        >
            {/* Card Media */}
            {localItem.isDone === false ? (
                <div className={`w-full min-h-[200px] ${aspectClass} bg-stone-200 flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-stone-300`}>
                    <div className="w-8 h-8 border-4 border-stone-300 border-t-stone-600 rounded-full animate-spin mb-2" />
                    <p className="text-xs font-medium text-stone-500">Media is being processed...</p>
                </div>
            ) : localItem.type === 'video' && /\.(mp4|webm|ogg)(\?|$)/i.test(localItem.coverImage) ? (
                <video
                    src={localItem.coverImage}
                    className={`w-full ${aspectClass} object-cover group-hover:scale-105 transition-transform duration-500`}
                    muted
                    loop
                    playsInline
                    autoPlay
                />
            ) : (
                <img
                    src={localItem.coverImage}
                    alt={localItem.promptTitle}
                    className={`w-full ${aspectClass} object-cover group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                />
            )}

            {/* Top-left Badge Pill */}
            <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider flex items-center gap-1 border border-white/10">
                {badgeText}
            </div>

            {/* Hover Overlay with Stats and Quick Actions */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">{localItem.promptTitle}</h3>
                <div className="flex justify-between items-center text-xs">

                    {/* Like Button */}
                    <button
                        onClick={handleLike}
                        disabled={actionLoading === 'like'}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md transition-all ${
                            liked
                                ? 'bg-red-500/80 text-white'
                                : 'bg-white/20 hover:bg-white/40'
                        } ${actionLoading === 'like' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <FiHeart className={liked ? 'fill-white text-white' : 'text-white'} />
                        <span>{likeCount.toLocaleString()}</span>
                    </button>

                    {/* Save Button */}
                    <button
                        onClick={handleSave}
                        disabled={actionLoading === 'save'}
                        className={`p-2 backdrop-blur-md rounded-full transition-all ${
                            saved
                                ? 'bg-amber-500/80 text-white'
                                : 'bg-white/20 hover:bg-white/40'
                        } ${actionLoading === 'save' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <FiBookmark className={saved ? 'fill-white text-white' : 'text-white'} />
                    </button>
                </div>
            </div>

            <LoginModal 
                isOpen={showLoginModal} 
                onClose={(e) => {
                    if (e) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                    setShowLoginModal(false);
                }} 
                message={loginModalMessage} 
            />
        </Link>
    );
}

export default ImageCard;