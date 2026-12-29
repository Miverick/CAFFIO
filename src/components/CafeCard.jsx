
import { useState, useEffect } from "react";
import {
  Star,
  MapPin,
  ArrowUpRight,
  X,
  Coffee,
  Heart,
  Share2,
  Copy,
  Check
} from "lucide-react";

function CafeCard({
  cafe,
  isFavorite,
  onToggleFavorite,
  onViewCafe,
  darkMode = false
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const openDetails = () => {
    onViewCafe?.(cafe.id);
    setShowDetails(true);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedCafeId = params.get("cafe");

    if (sharedCafeId === String(cafe.id)) {
      openDetails();
    }
  }, []);

  const handleShare = async () => {
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("cafe", cafe.id);

    try {
      await navigator.clipboard.writeText(shareUrl.toString());
      setCopied(true);

      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this café link:", shareUrl.toString());
    }
  };

  const textPrimary = darkMode ? "text-[#f3e9df]" : "text-[#35251e]";
  const textSecondary = darkMode ? "text-[#b9a99b]" : "text-[#81766c]";
  const mutedText = darkMode ? "text-[#a99584]" : "text-[#91867c]";
  const accentText = darkMode ? "text-[#c49a76]" : "text-[#76533d]";
  const borderColor = darkMode ? "border-[#46372d]" : "border-[#eee5da]";
  const surface = darkMode ? "bg-[#29211c]" : "bg-[#faf8f4]";
  const cardSurface = darkMode ? "bg-[#352a23]" : "bg-white";
  const softSurface = darkMode ? "bg-[#403229]" : "bg-[#f2ede6]";

  return (
    <>
      <article className="group w-full min-w-0 max-w-full">
        <div className={`relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-2xl ${softSurface}`}>
          <img
            src={cafe.image}
            alt={cafe.name}
            loading="lazy"
            className="h-full w-full max-w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5 opacity-70" />

          <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full border border-white/40 bg-[#faf8f4]/95 px-3 py-2 text-[11px] font-semibold tracking-wide text-[#76533d] shadow-sm">
            {cafe.category}
          </span>

          <button
            type="button"
            onClick={() => onToggleFavorite(cafe.id)}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className={`absolute right-4 top-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition duration-300 hover:scale-110 ${
              isFavorite
                ? "bg-white text-[#a45d50]"
                : "bg-white/95 text-[#76533d] hover:text-[#a45d50]"
            }`}
          >
            <Heart
              size={18}
              strokeWidth={1.8}
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>
        </div>

        <div className="min-w-0 px-1 pb-2 pt-5">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <h3 className={`min-w-0 break-words text-lg font-semibold tracking-tight transition-colors group-hover:text-[#c49a76] sm:text-xl ${textPrimary}`}>
              {cafe.name}
            </h3>

            <div className={`flex shrink-0 items-center gap-1 rounded-lg ${softSurface} px-2 py-1 text-sm font-semibold ${accentText}`}>
              <Star size={14} fill="#a47d5e" stroke="#a47d5e" />
              {cafe.rating}
            </div>
          </div>

          <div className={`mt-2 flex min-w-0 items-start gap-2 text-sm ${mutedText}`}>
            <MapPin size={14} className="mt-0.5 shrink-0" strokeWidth={1.7} />
            <span className="min-w-0 break-words">{cafe.location}</span>
          </div>

          <p className={`mt-3 line-clamp-2 min-h-12 break-words text-sm leading-6 ${textSecondary}`}>
            {cafe.description}
          </p>

          <div className={`mt-5 flex min-w-0 items-center justify-between gap-2 border-t ${borderColor} pt-4`}>
            <div className="min-w-0 text-sm">
              <span className={`font-semibold ${accentText}`}>
                {cafe.price}
              </span>
              <span className={`ml-1 text-xs ${mutedText}`}>
                · {cafe.reviews} reviews
              </span>
            </div>

            <button
              type="button"
              onClick={openDetails}
              className={`flex shrink-0 items-center gap-1 text-sm font-semibold transition-all hover:gap-2 hover:text-[#c49a76] ${accentText}`}
            >
              Details
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </article>

      {showDetails && (
        <div
          className="fixed inset-0 z-50 flex min-w-0 items-center justify-center overflow-y-auto overflow-x-hidden bg-[#241a15]/75 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setShowDetails(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${cafe.name} details`}
            className={`relative my-auto max-h-[92dvh] w-full min-w-0 max-w-xl overflow-x-hidden overflow-y-auto rounded-2xl shadow-2xl ${surface}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowDetails(false)}
              aria-label="Close details"
              className={`absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition hover:rotate-90 ${cardSurface} ${textPrimary}`}
            >
              <X size={19} />
            </button>

            <div className={`h-52 w-full min-w-0 overflow-hidden sm:h-64 ${softSurface}`}>
              <img
                src={cafe.image}
                alt={cafe.name}
                className="h-full w-full max-w-full object-cover"
              />
            </div>

            <div className="min-w-0 space-y-5 p-5 sm:p-8">
              <span className={`text-[11px] font-semibold tracking-[0.18em] ${darkMode ? "text-[#c49a76]" : "text-[#a47d5e]"}`}>
                {cafe.category.toUpperCase()}
              </span>

              <div className="min-w-0">
                <h2 className={`break-words text-2xl font-semibold tracking-tight sm:text-3xl ${textPrimary}`}>
                  {cafe.name}
                </h2>

                <div className={`mt-3 flex min-w-0 flex-wrap gap-x-5 gap-y-2 text-sm ${textSecondary}`}>
                  <span className="flex min-w-0 items-start gap-2 break-words">
                    <MapPin size={15} className="mt-0.5 shrink-0" />
                    {cafe.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <Star size={15} fill="#a47d5e" stroke="#a47d5e" />
                    {cafe.rating} ({cafe.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className={`border-t pt-5 ${borderColor}`}>
                <h3 className={`mb-2 font-semibold ${textPrimary}`}>
                  About this café
                </h3>
                <p className={`break-words text-sm leading-7 ${textSecondary}`}>
                  {cafe.description}
                </p>
              </div>

              <div className={`flex min-w-0 items-center gap-3 rounded-xl border p-4 ${borderColor} ${cardSurface}`}>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${softSurface}`}>
                  <Coffee size={21} className="text-[#c49a76]" />
                </div>
                <div className="min-w-0">
                  <p className={`text-xs ${mutedText}`}>Price range</p>
                  <p className={`font-semibold ${accentText}`}>
                    {cafe.price}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(cafe.id)}
                className={`flex w-full min-w-0 items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold text-white transition duration-300 active:scale-[0.98] ${
                  darkMode
                    ? "bg-[#8c674b] hover:bg-[#a47d5e]"
                    : "bg-[#76533d] hover:bg-[#5d402f]"
                }`}
              >
                <Heart
                  size={18}
                  fill={isFavorite ? "currentColor" : "none"}
                />
                {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className={`flex w-full min-w-0 items-center justify-center gap-2 rounded-xl border px-5 py-4 text-sm font-semibold transition duration-300 active:scale-[0.98] ${borderColor} ${cardSurface} ${accentText} hover:opacity-80`}
              >
                {copied ? (
                  <>
                    <Check size={18} />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Share2 size={18} />
                    Share Café
                    <Copy size={16} />
                  </>
                )}
              </button>

              <p className={`text-center text-xs ${mutedText}`}>
                Café information shown is sample listing data.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CafeCard;
