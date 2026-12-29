
import { useState } from "react";
import { Coffee, ChevronLeft, ChevronRight } from "lucide-react";

function CafePhotoGallery({ photos = [], cafeName = "Coffee Shop" }) {
  const validPhotos = photos.filter(
    photo => typeof photo === "string" && photo.trim() !== ""
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState([]);

  const availablePhotos = validPhotos.filter(
    photo => !failedPhotos.includes(photo)
  );

  const activePhoto = availablePhotos[activeIndex];

  const nextPhoto = () => {
    setActiveIndex(current =>
      (current + 1) % availablePhotos.length
    );
  };

  const previousPhoto = () => {
    setActiveIndex(current =>
      (current - 1 + availablePhotos.length) % availablePhotos.length
    );
  };

  if (!activePhoto) {
    return (
      <div className="flex h-56 items-center justify-center bg-[#eee3d6] dark:bg-[#403229] sm:h-72">
        <div className="text-center">
          <Coffee
            size={55}
            strokeWidth={1.2}
            className="mx-auto mb-3 text-[#79543e] dark:text-[#d7ad8e]"
          />
          <p className="text-sm text-[#79543e] dark:text-[#d7ad8e]">
            Photos not available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 overflow-hidden bg-[#eee3d6] dark:bg-[#403229] sm:h-72">
      <img
        src={activePhoto}
        alt={`${cafeName} photo ${activeIndex + 1}`}
        className="h-full w-full object-cover"
        onError={() => {
          setFailedPhotos(current => [...current, activePhoto]);
          setActiveIndex(0);
        }}
      />

      {availablePhotos.length > 1 && (
        <>
          <button
            type="button"
            onClick={previousPhoto}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
          >
            <ChevronRight size={22} />
          </button>

          <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
            {activeIndex + 1} / {availablePhotos.length}
          </div>
        </>
      )}
    </div>
  );
}

export default CafePhotoGallery;
