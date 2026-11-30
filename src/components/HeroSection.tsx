import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';
import { TopNav } from './TopNav';

interface HeroSectionProps {
  activeTab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';
  onTabChange: (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => void;
  onOpenWelcome: () => void;
  showArrivalPopup?: boolean;
  isArrivalFading?: boolean;
  onDismissArrival?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  showArrivalPopup = false,
  isArrivalFading = false,
  onDismissArrival,
}) => {
  const toFollowTotal = TO_FOLLOW_ARTICLES.length;
  const archiveTotal = ARCHIVE_ARTICLES.length;

  return (
    <>
      <section id="site-hero" className="relative w-full aspect-[2170/350] min-h-[6.5rem] sm:min-h-0 bg-[#FAF8F5]" style={{backgroundImage:`linear-gradient(rgba(250,248,245,.35),rgba(250,248,245,.35)),url(${import.meta.env.BASE_URL}header-paper-texture.png)`,backgroundRepeat:'repeat'}}> 
        <svg aria-label="Russia flag" viewBox="0 0 2170 350" className="absolute inset-0 w-full h-full pointer-events-none" style={{filter:'drop-shadow(5px 8px 5px rgba(35,25,15,.62)) drop-shadow(2px 3px 2px rgba(35,25,15,.28))',transform:'scale(1.296)',transformOrigin:'top left',overflow:'visible',zIndex:55}}><defs><clipPath id="original-corner-flag"><path d="M9 9 H318 C336 8 342 16 340 30 C339 42 329 45 324 36 C319 23 313 22 306 35 C299 47 302 58 287 68 C270 79 246 79 226 91 C204 104 190 116 181 133 C171 148 171 161 165 164 C147 166 127 170 114 185 C103 198 99 218 88 237 C77 252 63 257 50 270 C37 282 22 302 9 319 Z"/></clipPath></defs><image href={import.meta.env.BASE_URL+'corner-flag.webp'} width="360" height="350" clipPath="url(#original-corner-flag)"/></svg>
        <div className="pointer-events-none absolute inset-y-0 left-[24.3%] right-[0.7%] text-center" style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
          <h1 style={{textShadow:"0 2px 3px rgba(35,25,15,.35), 0 5px 10px rgba(35,25,15,.18)"}} className="absolute inset-x-0 top-[18.4%] h-[38.8%] flex items-center justify-center text-[clamp(1rem,4.72vw,7rem)] font-bold leading-none text-[#171310] whitespace-nowrap">
            Forgotten Composers
          </h1>
          <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="absolute inset-x-0 top-[54.1%] h-[24.6%] flex items-center justify-center text-[clamp(0.65rem,2.64vw,3.5rem)] leading-none text-[#4C2919]">
            Orchestral Music in Russia 1850–1950
          </p>
        </div>
        {showArrivalPopup && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-[calc(100%+3.5rem)] z-[60] flex justify-center px-4 transition-all duration-[3000ms] ease-out ${
              isArrivalFading ? 'opacity-0 scale-98' : 'opacity-100 scale-100'
            }`}
            role="status"
            aria-live="polite"
          >
            <div
              onClick={onDismissArrival}
              className={`bg-[#FAF8F5]/95 border-2 border-amber-900/75 rounded-lg px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-2xl text-center max-w-md cursor-pointer ${
                isArrivalFading ? '' : 'pointer-events-auto'
              }`}
            >
              <p className="font-serif text-sm sm:text-lg font-bold tracking-widest uppercase text-amber-900">
                NEW ADDITIONS TO THE ARCHIVE
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Sticky Top Navigation Bar: HOME + MENU dropdown */}
      <TopNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        onOpenWelcome={onOpenWelcome}
        archiveTotal={archiveTotal}
        toFollowTotal={toFollowTotal}
      />
    </>
  );
};
