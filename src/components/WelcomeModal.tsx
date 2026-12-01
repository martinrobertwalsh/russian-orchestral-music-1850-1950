import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 cursor-pointer"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-modal-title"
        className="bg-[#FAF8F5] border-2 border-stone-300 rounded-lg max-w-xl w-full shadow-2xl relative text-stone-900 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white/80 rounded-t-lg flex items-center justify-between gap-4">
          <h2
            id="welcome-modal-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-amber-900 tracking-tight"
          >
            Welcome
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close welcome message"
            className="p-1.5 -mr-1.5 rounded text-stone-600 hover:text-amber-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-4 font-serif text-stone-800 text-base sm:text-lg leading-relaxed rounded-b-lg">
          <p>
            Welcome to this website, which explores orchestral music written in Russia between 1850 and 1950. My focus is on composers whose work has sadly fallen into oblivion. By searching for orchestral scores from various sources I have hopefully created decent renditions of their music using Sibelius and Noteperformer software.
          </p>
          <p>
            We can at last hear their music brought back to life; music which has for too long been forgotten, and in some cases never performed.
          </p>
        </div>
      </div>
    </div>
  );
};
