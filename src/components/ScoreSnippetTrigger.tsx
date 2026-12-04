import {withoutSymphonyKeysInText} from '../utils/symphonyTitleText';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import React, { useEffect, useState } from 'react';
import { FileText, X } from 'lucide-react';

export interface ScoreSnippetTriggerProps {
  src: string;
  alt: string;
  buttonLabel?: string;
  modalTitle: string;
  modalSubtitle?: React.ReactNode;
}

export const ScoreSnippetTrigger: React.FC<ScoreSnippetTriggerProps> = ({
  src,
  alt,
  buttonLabel = 'SCORE SNIPPET',
  modalTitle,
  modalSubtitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-amber-50/70 text-stone-800 hover:text-amber-900 border border-stone-300 hover:border-amber-800/60 rounded-md font-mono text-xs font-semibold tracking-wider uppercase shadow-2xs transition-colors cursor-pointer"
        title={modalTitle}
      >
        <FileText className="w-3.5 h-3.5 text-amber-900 shrink-0" aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modalTitle}
            className="bg-white border-2 border-[#765B37] rounded-lg max-w-5xl w-full p-4 sm:p-5 shadow-2xl relative cursor-default text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-2.5 mb-3 border-b border-stone-200">
              <div className="min-w-0">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {modalTitle}
                </h3>
                {modalSubtitle && (
                  <p className="font-serif text-xs sm:text-sm text-stone-600 mt-0.5 leading-snug">
                    {withoutSymphonyKeysInText(modalSubtitle)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                aria-label="Close score snippet"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded border border-stone-200 bg-white">
              <img
                src={src}
                alt={withoutSymphonyKey(alt)}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
