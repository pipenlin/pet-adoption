import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ChevronRight } from 'lucide-react';
import type { Pet } from '../data/pets';

interface HeroSectionProps {
  featuredPets: Pet[];
  onSelectPet: (pet: Pet) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredPets,
  onSelectPet,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const spotlightPets = featuredPets.slice(0, 3);
  const activePet = spotlightPets[activeIndex] ?? spotlightPets[0];

  return (
    <section className="relative overflow-hidden border-b border-[#EAE5DC] bg-[#FAF9F7]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-6 py-12 lg:grid-cols-12 lg:py-16">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#B8500B]">
              台北大安暖陽園區 · 領養代替購買
            </p>
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight text-[#1F1C18]">
              遇見你的
              <span className="text-[#E86A17]">命中註定</span>
              毛小孩
            </h1>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#5C554E] md:text-[17px]">
              每一隻來到暖暖窩的狗狗與貓咪，都已完成健康檢查、基礎疫苗與耐心親訓。滑動看看牠們可愛的照片日常，也許你的新家人正在等你說聲早安。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pets"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#E86A17] px-6 py-3 text-base font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#CF5B0E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A17]"
              >
                瀏覽待認養毛孩
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#process"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-[#DDD6CB] bg-white px-5 py-3 text-base font-semibold text-[#1F1C18] transition-colors duration-150 hover:border-[#C5BCB0] hover:bg-[#F5F2EC]"
              >
                了解認養流程
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#EAE5DC] pt-6 text-sm text-[#5C554E]">
            <span>
              <strong className="font-bold text-[#1F1C18] tabular-nums">128</strong>{' '}
              組幸福媒合家庭
            </span>
            <span aria-hidden="true" className="text-[#CFC7BB]">
              ·
            </span>
            <span>
              <strong className="font-bold text-[#1F1C18] tabular-nums">100%</strong>{' '}
              完成基礎健檢與驅蟲
            </span>
            <span aria-hidden="true" className="text-[#CFC7BB]">
              ·
            </span>
            <span>專人追蹤適應關懷</span>
          </div>
        </motion.div>

        {/* Right Interactive Showcase Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 lg:col-span-6"
        >
          <div className="relative aspect-[16/10] max-h-[340px] w-full overflow-hidden rounded-2xl border border-[#EAE5DC] bg-[#F2EDE4]">
            {spotlightPets.map((pet, idx) => (
              <motion.img
                key={pet.id}
                src={pet.photoUrl}
                alt={pet.photoAlt}
                referrerPolicy="no-referrer"
                initial={false}
                animate={{
                  opacity: idx === activeIndex ? 1 : 0,
                  scale: idx === activeIndex ? 1 : 1.03,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute inset-0 h-full w-full object-cover ${
                  idx === activeIndex ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              />
            ))}

            {/* Measured contrast scrim for crisp readability */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

            {activePet && (
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <div>
                  <p className="text-xs font-medium text-white/85">
                    {activePet.speciesLabel} · {activePet.breed} ·{' '}
                    <span className="tabular-nums">{activePet.age}</span>
                  </p>
                  <p className="mt-1 text-xl font-bold">{activePet.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPet(activePet)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-white/95 px-3.5 py-2 text-xs font-bold text-[#1F1C18] transition-all duration-150 hover:bg-white active:scale-[0.97]"
                >
                  認識 {activePet.name}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive thumbnail switcher */}
          <div className="grid grid-cols-3 gap-3">
            {spotlightPets.map((pet, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#E86A17] bg-white shadow-sm'
                      : 'border-[#EAE5DC] bg-white/70 hover:border-[#D5CEC2] hover:bg-white'
                  }`}
                >
                  <img
                    src={pet.photoUrl}
                    alt={pet.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#1F1C18]">
                      {pet.name}
                    </p>
                    <p className="truncate text-xs text-[#5C554E]">{pet.breed}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
