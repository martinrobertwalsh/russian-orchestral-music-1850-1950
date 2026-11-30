import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, X } from 'lucide-react';

export interface CarouselCard {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  category: 'archive' | 'to-follow';
  tags: string[];
}

interface CardsCarouselProps {
  cards: CarouselCard[];
  onSelectCard?: (id: string) => void;
  centerControls?: boolean;
  showAlphaIndex?: boolean;
  alphaIndexTitle?: string;
}

const getSurname = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/);
  return parts[parts.length - 1] || fullName;
};

const splitNameBySurname = (fullName: string): { surname: string; forenames: string } => {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { surname: fullName.trim(), forenames: '' };
  }
  const surname = parts[parts.length - 1];
  const forenames = parts.slice(0, -1).join(' ');
  return { surname, forenames };
};

export const CardsCarousel: React.FC<CardsCarouselProps> = ({
  cards,
  onSelectCard,
  centerControls = false,
  showAlphaIndex = false,
  alphaIndexTitle = 'Archive Composers (A–Z)',
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isAlphaModalOpen, setIsAlphaModalOpen] = useState(false);

  const sortedCardsBySurname = useMemo(
    () =>
      [...cards].sort((a, b) =>
        getSurname(a.name).localeCompare(getSurname(b.name), 'en-GB', { sensitivity: 'base' })
      ),
    [cards]
  );

  useEffect(() => {
    if (!isAlphaModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAlphaModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAlphaModalOpen]);

  // Drag tracking refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftPosRef = useRef(0);
  const hasDraggedRef = useRef(false);

  // Accurately determine which card is closest to the left edge of the visible carousel
  const updateCurrentIndex = useCallback(() => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const articles = container.querySelectorAll<HTMLElement>('article');
    if (articles.length === 0) return;

    const currentScroll = container.scrollLeft;
    let closestIdx = 0;
    let minDistance = Infinity;

    articles.forEach((art, idx) => {
      const artLeft = art.offsetLeft - container.offsetLeft;
      const distance = Math.abs(artLeft - currentScroll);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setCurrentIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleScroll = () => {
      updateCurrentIndex();
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    // Initial calculation after layout
    const timer = setTimeout(updateCurrentIndex, 100);

    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [updateCurrentIndex, cards.length]);

  // Window-level mouseup cleanup to avoid sticking if mouse leaves carousel
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsMouseDown(false);
        updateCurrentIndex();
      }
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [updateCurrentIndex]);

  const scrollToIndex = (idx: number) => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const articles = container.querySelectorAll<HTMLElement>('article');
    if (articles[idx]) {
      const target = articles[idx];
      const targetLeft = target.offsetLeft - container.offsetLeft;
      container.scrollTo({
        left: targetLeft,
        behavior: 'smooth'
      });
      setCurrentIndex(idx);
    }
  };

  const scrollPrev = () => {
    if (!carouselRef.current || cards.length === 0) return;
    const targetIdx = (currentIndex - 1 + cards.length) % cards.length;
    scrollToIndex(targetIdx);
  };

  const scrollNext = () => {
    if (!carouselRef.current || cards.length === 0) return;
    const targetIdx = (currentIndex + 1) % cards.length;
    scrollToIndex(targetIdx);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - carouselRef.current.offsetLeft;
    scrollLeftPosRef.current = carouselRef.current.scrollLeft;
    setIsMouseDown(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 5) {
      hasDraggedRef.current = true;
    }
    carouselRef.current.scrollLeft = scrollLeftPosRef.current - walk;
  };

  const handleMouseUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsMouseDown(false);
      updateCurrentIndex();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Navigation Arrows & Position Counter */}
      <div className={`flex items-center ${centerControls ? 'justify-center' : 'justify-start'} border-b border-stone-200/80 pb-4`}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={scrollPrev}
              className="h-[34px] w-[34px] inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 shadow-2xs transition-all cursor-pointer hover:border-amber-900 active:scale-95"
              title="Previous composer card"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4 text-amber-950" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="h-[34px] w-[34px] inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 shadow-2xs transition-all cursor-pointer hover:border-amber-900 active:scale-95"
              title="Next composer card"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4 text-amber-950" />
            </button>
          </div>
          <span className="font-mono text-xs text-stone-600 tracking-wider font-semibold">
            {cards.length > 0 ? `${currentIndex + 1} of ${cards.length}` : '0 of 0'}
          </span>
          {showAlphaIndex && cards.length > 0 && (
            <button
              type="button"
              onClick={() => setIsAlphaModalOpen(true)}
              className="ml-5 h-[34px] px-3 inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-amber-50/70 hover:border-amber-900 text-stone-800 hover:text-amber-950 font-serif text-sm font-bold leading-none tracking-wider shadow-2xs transition-all cursor-pointer active:scale-95"
              title="List composers alphabetically by surname"
              aria-label="Open A to Z composer index"
            >
              A–Z
            </button>
          )}
        </div>
      </div>

      {/* Scrolling Carousel Container */}
      <div className="relative">
        {/* Scroll Track */}
        <div
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onDragStart={(e) => e.preventDefault()}
          className={`flex gap-6 overflow-x-auto pb-6 pt-2 px-1 scrollbar-none select-none touch-pan-x ${
            isMouseDown ? 'cursor-grabbing scroll-auto' : 'cursor-grab scroll-smooth snap-x snap-mandatory'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((article) => {
            const isToFollow = article.category === 'to-follow';
            return (
              <article
                key={article.id}
                onClick={
                  !onSelectCard
                    ? undefined
                    : () => {
                        if (!hasDraggedRef.current) {
                          onSelectCard(article.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }
                      }
                }
                className={`w-[310px] sm:w-[350px] md:w-[370px] first:ml-auto last:mr-auto shrink-0 snap-start bg-white rounded-lg border border-stone-200/90 overflow-hidden shadow-[0_6px_20px_-4px_rgba(28,25,23,0.12),0_2px_6px_-1px_rgba(28,25,23,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(28,25,23,0.18),0_4px_10px_-2px_rgba(28,25,23,0.09)] transition-all duration-200 flex flex-col select-none ${
                  onSelectCard
                    ? 'hover:border-stone-300 group cursor-pointer'
                    : 'cursor-default'
                }`}
              >
                {/* Portrait Container */}
                <div className="p-5 pb-6 bg-[#FAF9F7] border-b border-stone-200/80 flex items-center justify-start">
                  {/* Photo */}
                  <div
                    className={`w-36 sm:w-40 ${
                      onSelectCard ? 'group-hover:border-amber-800 group/portrait' : ''
                    } aspect-3/4 overflow-hidden rounded-xs border border-stone-300/80 bg-white shadow-[0_14px_24px_-4px_rgba(28,25,23,0.42),0_6px_10px_-2px_rgba(28,25,23,0.22)] shrink-0 transition-all duration-200`}
                    title={onSelectCard ? `Open article on ${article.name}` : undefined}
                  >
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={`${article.name} (${article.dates})`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top filter grayscale contrast-105 pointer-events-none ${
                          onSelectCard ? 'group-hover/portrait:scale-103 transition-transform duration-500' : ''
                        }`}
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-b from-stone-100 to-stone-200/80 flex flex-col items-center justify-center p-3 text-center">
                        <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-stone-700">
                          {article.name
                            .split(' ')
                            .filter((part) => !part.startsWith('“') && !part.startsWith('"'))
                            .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+/, '')[0] || '')
                            .join('')}
                        </span>
                        <span className="mt-1.5 font-serif text-xs text-stone-500 tabular-nums">
                          {article.dates}
                        </span>
                      </div>
                    )}
                  </div>

                </div>

                {/* Content body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    {/* Name title with dates below */}
                    <h3 className="font-serif text-xl sm:text-[22px] font-bold text-stone-900 transition-colors group-hover:text-amber-900 leading-snug">
                      {article.name}
                    </h3>
                    <p className="font-serif text-sm sm:text-base text-stone-500 tabular-nums mt-1">
                      ({article.dates})
                    </p>

                    {/* Notable Work section */}
                    {article.notableWork && (
                      <div className="mt-4 pt-3.5 border-t border-stone-200/70">
                        <div className="font-serif text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-stone-400 font-semibold">
                          NOTABLE WORK
                        </div>
                        <p className="font-serif text-sm text-stone-800 leading-snug mt-1">
                          {article.notableWork}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions / Status footer */}
                  <div className="mt-5 pt-3.5 border-t border-stone-200/70 flex items-center justify-between">
                    {onSelectCard ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCard(article.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }}
                        className="text-xs sm:text-sm font-sans font-semibold text-stone-900 group-hover:text-amber-900 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-amber-900 shrink-0" />
                        <span>{isToFollow ? 'Read article' : 'Full Archival Page'}</span>
                      </button>
                    ) : (
                      <span className="text-xs sm:text-sm font-serif italic text-stone-400 flex items-center gap-2 select-none">
                        <BookOpen className="w-4 h-4 text-stone-300 shrink-0" />
                        <span>{isToFollow ? 'Read article' : 'Full Archival Page'}</span>
                      </span>
                    )}
                    {isToFollow && (
                      <span className="font-serif text-xs text-stone-500">
                        Samples only
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dot Navigation Indicators */}
        {cards.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? 'w-7 bg-stone-800'
                    : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${idx + 1}: ${card.name}`}
                title={card.name}
              />
            ))}
          </div>
        )}

        <div className="mt-2 text-center">
          <span className="font-serif italic text-xs text-stone-500">
            Use arrows, drag with mouse, or swipe horizontally to view all composers
          </span>
        </div>
      </div>

      {/* A–Z Alphabetical Composer Index Modal */}
      {showAlphaIndex && isAlphaModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setIsAlphaModalOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#765B37] rounded-lg max-w-md w-full p-5 sm:p-6 shadow-2xl relative cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 mb-4 border-b border-stone-200 gap-3">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                  {alphaIndexTitle}
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-stone-600 mt-0.5">
                  Alphabetical order by surname
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAlphaModalOpen(false)}
                className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="divide-y divide-stone-200 bg-[#FAF8F5] border border-stone-200 rounded overflow-hidden max-h-[65vh] overflow-y-auto">
              {sortedCardsBySurname.map((card) => {
                const { surname, forenames } = splitNameBySurname(card.name);
                return (
                  <li key={card.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAlphaModalOpen(false);
                        if (onSelectCard) {
                          onSelectCard(card.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        } else {
                          const idx = cards.findIndex((c) => c.id === card.id);
                          if (idx !== -1) scrollToIndex(idx);
                        }
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-amber-50/80 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="font-serif text-base sm:text-lg text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                          <span className="font-bold">{surname}</span>
                          {forenames && <span className="font-normal">, {forenames}</span>}
                        </div>
                        <div className="font-serif italic text-xs text-stone-600 truncate mt-0.5">
                          {card.notableWork}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-stone-500 tabular-nums shrink-0">
                        {card.dates}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
