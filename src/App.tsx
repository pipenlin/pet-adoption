import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PETS_DATA, type Pet, type PetSpecies } from './data/pets';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PetCard } from './components/PetCard';
import { AdoptionProcess } from './components/AdoptionProcess';
import { Footer } from './components/Footer';
import { AdoptionModal } from './components/AdoptionModal';

type FilterType = 'all' | PetSpecies;

export default function App() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const counts = useMemo(() => {
    const dogs = PETS_DATA.filter((p) => p.species === 'dog').length;
    const cats = PETS_DATA.filter((p) => p.species === 'cat').length;
    return {
      all: PETS_DATA.length,
      dog: dogs,
      cat: cats,
    };
  }, []);

  const filteredPets = useMemo(() => {
    if (filter === 'all') return PETS_DATA;
    return PETS_DATA.filter((pet) => pet.species === filter);
  }, [filter]);

  const handleOpenPetModal = (pet: Pet) => {
    setSelectedPet(pet);
    setModalOpen(true);
  };

  const handleOpenVisitModal = () => {
    setSelectedPet(null);
    setModalOpen(true);
  };

  const filterTabs: { id: FilterType; label: string; count: number }[] = [
    { id: 'all', label: '全部毛孩', count: counts.all },
    { id: 'dog', label: '狗狗', count: counts.dog },
    { id: 'cat', label: '貓咪', count: counts.cat },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F7] text-[#1F1C18]">
        <Navbar onOpenVisitModal={handleOpenVisitModal} />

        <main>
          <HeroSection
            featuredPets={PETS_DATA}
            onSelectPet={handleOpenPetModal}
          />

          {/* Adoptable Pets Grid + Filter Section */}
          <section id="pets" className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="flex flex-col justify-between gap-6 border-b border-[#EAE5DC] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold text-[#B8500B]">
                  等待幸福的小生命
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-tight text-[#1F1C18]">
                  認識正在找家的毛孩們
                </h2>
                <p className="mt-2 text-sm text-[#5C554E]">
                  左右滑動照片或點擊箭頭，看看牠們寫真與日常玩耍、午睡的模樣。
                </p>
              </div>

              {/* Segmented Filter Control: 全部 / 狗 / 貓 */}
              <div
                role="tablist"
                aria-label="動物類別篩選"
                className="inline-flex shrink-0 self-start rounded-xl border border-[#EAE5DC] bg-[#F2EDE4] p-1 md:self-auto"
              >
                {filterTabs.map((tab) => {
                  const isActive = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(tab.id)}
                      className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A17] ${
                        isActive
                          ? 'text-[#1F1C18]'
                          : 'text-[#5C554E] hover:text-[#1F1C18]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-filter-tab"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <span>{tab.label}</span>
                        <span className="text-xs font-medium text-[#8C8277] tabular-nums">
                          ({tab.count})
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cards Grid - 2 cards per row */}
            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredPets.map((pet, idx) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    index={idx}
                    onAdoptClick={handleOpenPetModal}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </section>

          <AdoptionProcess />
        </main>

        <Footer />

        <AdoptionModal
          isOpen={modalOpen}
          selectedPet={selectedPet}
          allPets={PETS_DATA}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
