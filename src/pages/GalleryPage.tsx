import { useState } from 'react';
import { X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useCommunity } from '../context/CommunityContext';
import type { GalleryItem } from '../types/community';
import { filterGallery } from '../utils/communityLogic';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Festivals',
  'Music & Dance',
  'Food & Samay Baji',
  'Community',
];

export function GalleryPage() {
  const { gallery } = useCommunity();
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items = filterGallery(gallery, activeCategory);

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              Gallery
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
              Moments from our community
            </h1>
            <p className="text-base text-[#52555E]">
              Visual archive of our Jatras, percussion circles, community feasts, and family
              celebrations across Queensland.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5 pt-2"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-[#16181D] text-white border-[#16181D]'
                    : 'bg-[#F7F6F2] text-[#52555E] border-[#E4E1D8] hover:text-[#16181D]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left bg-white border border-[#E4E1D8] rounded-lg overflow-hidden hover:border-[#9B1C1C] transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] bg-[#EBE8DF] overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <div className="text-xs text-[#52555E]">
                  {item.category} · {item.dateLabel} · {item.location}
                </div>
                <h2 className="font-display text-lg font-semibold text-[#16181D] group-hover:text-[#9B1C1C] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#52555E] line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16181D]/85 p-4"
        >
          <div className="relative w-full max-w-4xl bg-white border border-[#E4E1D8] rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photograph viewer"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-md bg-white/95 border border-[#E4E1D8] flex items-center justify-center text-[#16181D] hover:bg-[#16181D] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#16181D] max-h-[68vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                className="w-full max-h-[68vh] object-contain"
              />
            </div>
            <div className="p-6 space-y-1.5">
              <div className="text-xs font-medium text-[#9B1C1C]">
                {lightboxItem.category} · {lightboxItem.dateLabel} · {lightboxItem.location}
              </div>
              <h2 id="lightbox-title" className="font-display text-2xl font-semibold text-[#16181D]">
                {lightboxItem.title}
              </h2>
              <p className="text-sm text-[#52555E]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
