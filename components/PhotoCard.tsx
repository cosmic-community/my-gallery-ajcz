import Link from 'next/link';
import type { Photo } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface PhotoCardProps {
  photo: Photo;
  priority?: boolean;
}

export default function PhotoCard({ photo, priority = false }: PhotoCardProps) {
  const imageUrl = photo.metadata?.image?.imgix_url;
  const category = getMetafieldValue(photo.metadata?.category);
  const location = getMetafieldValue(photo.metadata?.location);

  return (
    <Link href={`/photos/${photo.slug}`} className="group photo-card block">
      <div className="aspect-[4/3] relative overflow-hidden rounded-lg bg-gray-100">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={photo.title}
            width={400}
            height={300}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading={priority ? 'eager' : 'lazy'}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <h3 className="text-white font-semibold text-sm">{photo.title}</h3>
          {location && (
            <p className="text-white/80 text-xs mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {location}
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 px-1">
        <h3 className="font-medium text-gray-900 text-sm group-hover:text-primary-600 transition-colors">
          {photo.title}
        </h3>
        {category && (
          <span className="inline-block mt-1 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            {category}
          </span>
        )}
      </div>
    </Link>
  );
}