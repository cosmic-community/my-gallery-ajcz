import Link from 'next/link';
import type { Collection } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  const coverUrl = collection.metadata?.cover_image?.imgix_url;
  const description = getMetafieldValue(collection.metadata?.description);
  const photoCount = collection.metadata?.photos?.length ?? 0;

  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-gray-100">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=800&h=534&fit=crop&auto=format,compress`}
            alt={collection.title}
            width={400}
            height={267}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-white font-bold text-lg">{collection.title}</h3>
          {description && (
            <p className="text-white/80 text-sm mt-1 line-clamp-2">{description}</p>
          )}
          <div className="mt-2 flex items-center gap-2 text-white/70 text-xs">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          </div>
        </div>
      </div>
    </Link>
  );
}