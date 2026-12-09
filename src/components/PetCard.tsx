import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Heart } from 'lucide-react';
import type { Pet } from '../data/pets';
import { PetCarousel } from './PetCarousel';

interface PetCardProps {
  pet: Pet;
  index: number;
  onAdoptClick: (pet: Pet) => void;
}

interface BurstParticle {
  id: number;
  xOffset: number;
}

export const PetCard: React.FC<PetCardProps> = ({
  pet,
  index,
  onAdoptClick,
}) => {
  const [bursts, setBursts] = useState<BurstParticle[]>([]);

  const handleAdopt = () => {
    const now = Date.now();
    const particles: BurstParticle[] = [-24, -8, 10, 26].map((xOffset, i) => ({
      id: now + i,
      xOffset,
    }));
    setBursts(particles);
    setTimeout(() => setBursts([]), 950);
    onAdoptClick(pet);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE5DC] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(31,28,24,0.08)] sm:flex-row"
    >
      <div className="sm:w-[225px] sm:shrink-0">
        <PetCarousel pet={pet} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Title & Unboxed Typographic Metadata (Zero-Pill Discipline) */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-extrabold tracking-tight text-[#1F1C18]">
            {pet.name}
          </h3>
          <span className="shrink-0 text-xs font-semibold text-[#B8500B]">
            {pet.speciesLabel}
          </span>
        </div>

        <p className="mt-1 text-xs font-medium text-[#5C554E] tabular-nums">
          {pet.breed}
          <span aria-hidden="true" className="mx-1.5 text-[#CFC7BB]">
            ·
          </span>
          {pet.age}
          <span aria-hidden="true" className="mx-1.5 text-[#CFC7BB]">
            ·
          </span>
          {pet.gender}
        </p>

        {/* Personality Description */}
        <p className="mt-3 text-sm leading-relaxed text-[#3E3832]">
          {pet.personality}
        </p>

        {/* Health Status (Clean hairline divider + check icons, no pills) */}
        <div className="mt-4 border-t border-[#F0ECE4] pt-3">
          <p className="mb-2 text-[11px] font-bold tracking-wide text-[#5C554E]">
            健康狀況與照護紀錄
          </p>
          <ul className="grid grid-cols-2 gap-x-2.5 gap-y-1.5">
            {pet.healthStatus.map((item) => (
              <li
                key={item}
                className="flex items-start gap-1.5 text-xs font-medium text-[#2D4F38]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Adopt Action Button */}
        <div className="relative mt-auto pt-4">
          {bursts.map((particle) => (
            <span
              key={particle.id}
              aria-hidden="true"
              style={{ left: `calc(50% + ${particle.xOffset}px)` }}
              className="animate-heart-rise pointer-events-none absolute -top-1 text-[#E86A17]"
            >
              <Heart className="h-4 w-4 fill-current" />
            </span>
          ))}

          <button
            type="button"
            onClick={handleAdopt}
            className="group/btn flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#E86A17] px-4 py-2.5 text-sm font-bold text-white transition-all duration-150 hover:bg-[#CF5B0E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A17]"
          >
            <Heart
              className="h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110 group-hover/btn:fill-white"
              aria-hidden="true"
            />
            我想認養 {pet.name}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
