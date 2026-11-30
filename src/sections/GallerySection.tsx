import { useState } from 'react';
import { Expand, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/gallery';
import { GalleryLightbox } from '../components/GalleryLightbox';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const handlePrev = () => {
    if (currentIdx < 0 || filteredItems.length === 0) return;
    const prevIdx = (currentIdx - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  };

  const handleNext = () => {
    if (currentIdx < 0 || filteredItems.length === 0) return;
    const nextIdx = (currentIdx + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white border-b border-[#DCE4F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="07"
          eyebrow="Creative Portfolio"
          title="Design, Media & Visual Gallery"
          subtitle="Curated creative showcase spanning Figma interfaces, posters, event creatives, ISTE MBCET design collateral, ID cards, and campus media. Replaceable placeholder slots are structured below."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter creative gallery"
          className="mb-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-sm border px-3.5 py-2 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#061A37] bg-[#061A37] text-[#E8B64C] font-semibold'
                    : 'border-[#DCE4F0] bg-[#F4F7FB] text-slate-700 hover:border-[#174A86] hover:text-[#061A37]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group flex flex-col rounded border border-[#DCE4F0] bg-[#F4F7FB]/70 overflow-hidden transition-all hover:border-[#174A86] hover:shadow-md"
            >
              {/* Placeholder Artwork Frame */}
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative aspect-[4/3] w-full bg-[#061A37] blueprint-grid-dark p-5 text-left flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[11px] font-semibold text-[#E8B64C] bg-[#071B38] border border-[#E8B64C]/30 px-2 py-0.5 rounded-sm">
                    {item.slotCode}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#174A86] bg-[#071B38] text-slate-300 transition-colors group-hover:border-[#E8B64C] group-hover:text-[#E8B64C]">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div className="my-auto rounded border border-dashed border-[#174A86] bg-[#071B38]/85 p-4 text-center">
                  <ImageIcon className="h-6 w-6 text-[#E8B64C] mx-auto mb-1.5" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
                    Replaceable Asset Slot
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Click to open lightbox preview
                  </p>
                </div>

                <div className="flex items-center justify-between w-full font-mono text-[10px] text-slate-400">
                  <span>{item.category}</span>
                  <span>{item.toolUsed}</span>
                </div>
              </button>

              {/* Metadata */}
              <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-[#061A37]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DCE4F0] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#174A86]">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="font-mono text-xs font-semibold text-[#061A37] hover:text-[#174A86]"
                  >
                    Preview →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <GalleryLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={filteredItems.length > 1}
      />
    </section>
  );
}
