// app/photos/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPhotoBySlug, getPhotos, getMetafieldValue } from '@/lib/cosmic';

interface PhotoDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PhotoDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const photo = await getPhotoBySlug(slug);
  if (!photo) {
    return { title: 'Photo Not Found — My Gallery' };
  }
  return {
    title: `${photo.title} — My Gallery`,
    description: getMetafieldValue(photo.metadata?.description) || `View ${photo.title} in our gallery`,
  };
}

export default async function PhotoDetailPage({ params }: PhotoDetailPageProps) {
  const { slug } = await params;
  const photo = await getPhotoBySlug(slug);

  if (!photo) {
    notFound();
  }

  const imageUrl = photo.metadata?.image?.imgix_url;
  const description = getMetafieldValue(photo.metadata?.description);
  const camera = getMetafieldValue(photo.metadata?.camera);
  const location = getMetafieldValue(photo.metadata?.location);
  const category = getMetafieldValue(photo.metadata?.category);

  // Fetch all photos for navigation
  const allPhotos = await getPhotos();
  const currentIndex = allPhotos.findIndex((p) => p.slug === slug);
  const prevPhoto = currentIndex > 0 ? allPhotos[currentIndex - 1] : null;
  const nextPhoto = currentIndex < allPhotos.length - 1 ? allPhotos[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/photos"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Gallery
        </Link>
      </div>

      {/* Photo Display */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {imageUrl && (
          <div className="rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
            <img
              src={`${imageUrl}?w=2400&h=1600&fit=max&auto=format,compress&q=90`}
              alt={photo.title}
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Photo Info */}
        <div className="mt-8 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            {photo.title}
          </h1>

          {description && (
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">{description}</p>
          )}

          {/* Metadata Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {camera && (
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Camera</p>
                <p className="mt-1 text-sm font-medium text-gray-900">{camera}</p>
              </div>
            )}
            {location && (
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Location</p>
                <p className="mt-1 text-sm font-medium text-gray-900">{location}</p>
              </div>
            )}
            {category && (
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Category</p>
                <p className="mt-1 text-sm font-medium text-gray-900">{category}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
          {prevPhoto ? (
            <Link
              href={`/photos/${prevPhoto.slug}`}
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {prevPhoto.title}
            </Link>
          ) : (
            <div />
          )}
          {nextPhoto ? (
            <Link
              href={`/photos/${nextPhoto.slug}`}
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              {nextPhoto.title}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}