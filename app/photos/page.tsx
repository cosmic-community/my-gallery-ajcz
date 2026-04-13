import type { Metadata } from 'next';
import { getPhotos } from '@/lib/cosmic';
import CategoryFilter from '@/components/CategoryFilter';

export const metadata: Metadata = {
  title: 'Photos — My Gallery',
  description: 'Browse our complete photography collection.',
};

export default async function PhotosPage() {
  const photos = await getPhotos();

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="section-heading">Photo Gallery</h1>
        <p className="section-subheading">
          Browse through our complete collection of photographs
        </p>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-500 text-lg">No photos available yet.</p>
          <p className="text-gray-400 text-sm mt-2">Check back soon for new work!</p>
        </div>
      ) : (
        <CategoryFilter photos={photos} />
      )}
    </div>
  );
}