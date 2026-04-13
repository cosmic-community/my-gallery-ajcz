// app/collections/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCollectionBySlug, getMetafieldValue } from '@/lib/cosmic';
import PhotoCard from '@/components/PhotoCard';

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) {
    return { title: 'Collection Not Found — My Gallery' };
  }
  return {
    title: `${collection.title} — My Gallery`,
    description: getMetafieldValue(collection.metadata?.description) || `Browse the ${collection.title} collection`,
  };
}

export default async function CollectionDetailPage({ params }: CollectionDetailPageProps) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const coverUrl = collection.metadata?.cover_image?.imgix_url;
  const description = getMetafieldValue(collection.metadata?.description);
  const photos = collection.metadata?.photos ?? [];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative h-[40vh] min-h-[300px] overflow-hidden">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=2400&h=800&fit=crop&auto=format,compress&q=80`}
            alt={collection.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-950" />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              {collection.title}
            </h1>
            {description && (
              <p className="mt-3 text-white/80 text-lg max-w-2xl mx-auto">{description}</p>
            )}
            <p className="mt-3 text-white/60 text-sm">
              {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
            </p>
          </div>
        </div>
      </div>

      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/collections"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All Collections
        </Link>
      </div>

      {/* Photos Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {photos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">This collection is empty.</p>
            <p className="text-gray-400 text-sm mt-2">Photos will be added soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => {
              if (!photo || !photo.id) return null;
              return <PhotoCard key={photo.id} photo={photo} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
}