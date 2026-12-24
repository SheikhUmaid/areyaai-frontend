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

function ImageCard(props) {
    const { user } = useAuth();
    return <Card key={[user?._id, props.item._id, props.item.updatedAt, props.initialSaved].join(":")} {...props} />;
}

function Card({ item, onToast, initialSaved = false }) {
    const { user } = useAuth();

    const [localItem, setLocalItem] = useState(item);
    const [liked, setLiked] = useState(() => getIsLiked(user?._id, localItem._id));
    const [saved, setSaved] = useState(() => getIsSaved(user?._id, localItem._id, initialSaved));
    const [likeCount, setLikeCount] = useState(localItem.likes || 0);
    const [actionLoading, setActionLoading] = useState(null); // 'like' | 'save' | null
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [loginModalMessage, setLoginModalMessage] = useState("");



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



    const badgeText = localItem.aiTool || "AI";
    const aspectClass = localItem.aspect || 'aspect-auto min-h-32';

    const handleLike = async () => {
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

    const handleSave = async () => {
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
        <article className="mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-xs sm:mb-4">
          <Link to={`/prompt/${localItem._id}`} className="group block focus-visible:outline-offset-[-3px]">
            <div className="relative overflow-hidden bg-stone-100">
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
                    alt=""
                    className={`w-full ${aspectClass} object-cover group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                />
            )}

              <span className="absolute top-2 left-2 max-w-[90%] truncate rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badgeText}
              </span>
            </div>
            <h3 className="mx-3 mt-3 line-clamp-2 text-sm leading-snug font-medium wrap-anywhere group-hover:text-blue-700 sm:text-base">{localItem.promptTitle}</h3>
          </Link>
          <div className="flex items-center justify-between px-1 pb-0.5 text-stone-600">
            <button type="button" aria-label={liked ? 'Unlike prompt' : 'Like prompt'} aria-pressed={liked}
              onClick={handleLike} disabled={!!actionLoading}
              className="flex min-h-11 min-w-11 items-center gap-1.5 rounded-xl px-2 text-xs font-medium hover:text-rose-600 aria-pressed:text-rose-600">
              <FiHeart size={17} className={liked ? 'fill-current' : ''} />
              {likeCount.toLocaleString(undefined, { notation: 'compact' })}
            </button>
            <button type="button" aria-label={saved ? 'Remove from saved' : 'Save prompt'} aria-pressed={saved}
              onClick={handleSave} disabled={!!actionLoading}
              className="grid size-11 place-items-center rounded-xl hover:text-blue-700 aria-pressed:text-blue-700">
              <FiBookmark size={17} className={saved ? 'fill-current' : ''} />
            </button>
          </div>
          <LoginModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
                message={loginModalMessage}
            />
        </article>
    );
}

export default ImageCard;
