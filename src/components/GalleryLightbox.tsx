import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GalleryItem } from '../data/gallery';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function GalleryLightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox preview: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A37]/90 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded border border-[#174A86] bg-[#071B38] text-white shadow-2xl overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#174A86] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#E8B64C]">
                  {item.slotCode}
                </span>
                <span className="text-slate-500">/</span>
                <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                  {item.category}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="rounded p-1 text-slate-300 hover:bg-[#174A86] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Visual Specimen Area */}
            <div className="relative bg-[#061A37] blueprint-grid-dark p-8 sm:p-12 flex items-center justify-center min-h-[300px]">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous item"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded border border-[#174A86] bg-[#071B38]/90 text-white hover:border-[#E8B64C] hover:text-[#E8B64C]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="max-w-md w-full rounded border border-dashed border-[#174A86] bg-[#071B38]/90 p-8 text-center">
                <ImageIcon className="h-10 w-10 text-[#E8B64C] mx-auto mb-3" />
                <p className="font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                  REPLACEABLE PORTFOLIO SLOT // {item.slotCode}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  {item.replaceInstructions}
                </p>
              </div>

              {hasMultiple && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next item"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded border border-[#174A86] bg-[#071B38]/90 text-white hover:border-[#E8B64C] hover:text-[#E8B64C]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Caption Footer */}
            <div className="border-t border-[#174A86] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-200">{item.caption}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  Medium / Tool: {item.toolUsed}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#E8B64C] shrink-0">
                ESC to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
