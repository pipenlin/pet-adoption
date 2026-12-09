import React from 'react';

interface NavbarProps {
  onOpenVisitModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVisitModal }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE5DC] bg-[#FAF9F7]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#"
          className="shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#1F1C18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86A17]"
        >
          毛孩暖暖窩
        </a>

        <nav
          aria-label="主導覽列"
          className="hidden items-center gap-7 text-sm font-medium text-[#5C554E] md:flex"
        >
          <a
            href="#pets"
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#1F1C18] hover:underline hover:underline-offset-4"
          >
            待認養毛孩
          </a>
          <a
            href="#process"
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#1F1C18] hover:underline hover:underline-offset-4"
          >
            認養流程
          </a>
          <a
            href="#stories"
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#1F1C18] hover:underline hover:underline-offset-4"
          >
            暖心日常
          </a>
          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#1F1C18] hover:underline hover:underline-offset-4"
          >
            聯絡我們
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenVisitModal}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#E86A17] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#CF5B0E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A17]"
          >
            預約參訪
          </button>
        </div>
      </div>
    </header>
  );
};
