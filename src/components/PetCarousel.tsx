import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, PawPrint } from 'lucide-react';
import type { Pet } from '../data/pets';
import { PetSceneIllustration } from './PetSceneIllustration';

interface PetCarouselProps {
  pet: Pet;
}

export const PetCarousel: React.FC<PetCarouselProps> = ({ pet }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const totalSlides = pet.slideCaptions.length;

  const goToSlide = (index: number) => {
    setCurrentIndex((index + totalSlides) % totalSlides);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 36) {
      goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="group relative h-52 w-full overflow-hidden bg-[#F2EDE4] select-none sm:h-full sm:min-h-[250px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label={`${pet.name}的照片輪播`}
    >
      {/* Sliding Track */}
      <div
        className="flex h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {/* Slide 0: High-Resolution Photograph with Zero-Broken-Image fallback */}
        <div className="relative h-full w-full shrink-0">
          {!imgFailed ? (
            <img
              src={pet.photoUrl}
              alt={pet.photoAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EFE6] text-[#5C554E]">
              <PawPrint className="mb-2 h-8 w-8 text-[#E86A17]" aria-hidden="true" />
              <span className="text-sm font-semibold">{pet.name}</span>
            </div>
          )}
        </div>

        {/* Slide 1: Playtime Illustrated Scene */}
        <div className="relative h-full w-full shrink-0">
          <PetSceneIllustration pet={pet} scene="play" />
        </div>

        {/* Slide 2: Cozy Nap Illustrated Scene */}
        <div className="relative h-full w-full shrink-0">
          <PetSceneIllustration pet={pet} scene="nap" />
        </div>
      </div>

      {/* Bottom Contrast Scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

      {/* Caption & Slide Controls Row */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3 py-2.5 text-white">
        <span className="truncate text-[11px] font-medium tracking-wide text-white/95">
          {pet.slideCaptions[currentIndex]}
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="flex items-center gap-1" role="tablist" aria-label="切換照片">
            {pet.slideCaptions.map((caption, idx) => (
              <button
                key={caption}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`查看${caption}`}
                onClick={() => goToSlide(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white ${
                  idx === currentIndex
                    ? 'w-4 bg-white'
                    : 'w-1.5 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-medium text-white/85 tabular-nums">
            {currentIndex + 1}/{totalSlides}
          </span>
        </div>
      </div>

      {/* Left / Right Arrow Buttons (>=40px touch targets) */}
      <button
        type="button"
        onClick={() => goToSlide(currentIndex - 1)}
        aria-label="上一張照片"
        className="absolute top-1/2 left-2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1F1C18] shadow-md transition-all duration-150 hover:bg-white active:scale-95 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => goToSlide(currentIndex + 1)}
        aria-label="下一張照片"
        className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1F1C18] shadow-md transition-all duration-150 hover:bg-white active:scale-95 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
};
