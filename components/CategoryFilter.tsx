'use client';

import { useState, useMemo } from 'react';
import type { Photo } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import PhotoCard from '@/components/PhotoCard';

interface CategoryFilterProps {
  photos: Photo[];
}

export default function CategoryFilter({ photos }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = new Set<string>();
    photos.forEach((photo) => {
      const category = getMetafieldValue(photo.metadata?.category);
      if (category) {
        cats.add(category);
      }
    });
    return ['All', ...Array.from(cats).sort()];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return photos;
    return photos.filter(
      (photo) => getMetafieldValue(photo.metadata?.category) === activeCategory
    );
  }, [photos, activeCategory]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
              activeCategory === category
                ? 'bg-neutral-950 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No photos found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </div>
  );
}