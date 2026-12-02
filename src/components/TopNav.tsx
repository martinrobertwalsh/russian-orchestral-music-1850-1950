import {useComposerPage} from '../utils/useComposerPage';
import {CountryMenuLinks} from './CountryMenuLinks';
import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

type Tab = 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';

interface TopNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onOpenWelcome: () => void;
  archiveTotal: number;
  toFollowTotal: number;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  archiveTotal,
  toFollowTotal,
}) => {
  const isComposerPage=useComposerPage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isMenuTabActive =
    activeTab === 'archive' || activeTab === 'to-follow' || activeTab === 'contact';

  useEffect(() => {
    if (!isMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleMenuTabSelect = (tab: 'archive' | 'to-follow' | 'contact') => {
    setIsMenuOpen(false);
    onTabChange(tab);
  };

  return (
    <nav className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-y border-stone-300 py-2 sm:py-2.5 px-4 sticky top-0 z-50 shadow-md">
      <div className="country-action-bar relative max-w-4xl mx-auto grid grid-cols-4 items-center gap-1 sm:gap-5">
        <button type="button" onClick={()=>window.location.assign('/orchestral-music-1850-1950/')} className="min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-colors cursor-pointer inline-flex items-center justify-center whitespace-nowrap bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.26)] focus-visible:outline-2 focus-visible:outline-amber-800">MAIN INDEX</button>
        <button
          onClick={() => {
            setIsMenuOpen(false);
            onTabChange('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-all cursor-pointer ${
            activeTab === 'home'
              ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_7px_16px_-2px_rgba(28,25,23,0.52),0_3px_8px_-1px_rgba(28,25,23,0.34)] border border-stone-900 ring-1 ring-stone-900/30'
              : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.40),0_3px_6px_-1px_rgba(28,25,23,0.26)] hover:shadow-[0_8px_18px_-2px_rgba(28,25,23,0.48),0_4px_8px_-1px_rgba(28,25,23,0.32)]'
          }`}
        >
          {isComposerPage ? 'BACK TO LIST' : 'HOME'}
        </button>
          


        <div ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            className={`min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${
              isMenuOpen || isMenuTabActive
                ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_7px_16px_-2px_rgba(28,25,23,0.52),0_3px_8px_-1px_rgba(28,25,23,0.34)] border border-stone-900 ring-1 ring-stone-900/30'
                : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.40),0_3px_6px_-1px_rgba(28,25,23,0.26)] hover:shadow-[0_8px_18px_-2px_rgba(28,25,23,0.48),0_4px_8px_-1px_rgba(28,25,23,0.32)]'
            }`}
          >
            {isMenuOpen ? (
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>MENU</span>
          </button>

          {isMenuOpen && (
            <div
              role="menu"
              aria-label="Country websites"
              className="absolute left-1/2 -translate-x-1/2 top-full mt-4 z-50 w-[360px] sm:w-[460px] max-w-[calc(100vw-2rem)] bg-[#FAF8F5] border border-stone-300 rounded-lg p-4 sm:p-5 shadow-[0_16px_34px_-6px_rgba(28,25,23,0.34),0_6px_14px_-2px_rgba(28,25,23,0.2)] flex flex-col gap-2 max-h-[70dvh] overflow-y-auto"
            >
<CountryMenuLinks onSelect={()=>setIsMenuOpen(false)}/>
</div>
          )}
        </div>
      <button type="button" onClick={()=>{setIsMenuOpen(false);onTabChange('contact');}} className="min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-colors cursor-pointer bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.26)] focus-visible:outline-2 focus-visible:outline-amber-800">CONTACT</button>
      </div>
    </nav>
  );
};
