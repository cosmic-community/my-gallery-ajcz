import type { Metadata } from 'next';
import { getCollections } from '@/lib/cosmic';
import CollectionCard from '@/components/CollectionCard';

export const metadata: Metadata = {
  title: 'Collections — My Gallery',
  description: 'Explore our curated photo collections.',
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="section-heading">Collections</h1>
        <p className="section-subheading">
          Curated groups of photographs, each telling a unique story
        </p>
      </div>

      {collections.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p className="text-gray-500 text-lg">No collections available yet.</p>
          <p className="text-gray-400 text-sm mt-2">Collections are coming soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
}