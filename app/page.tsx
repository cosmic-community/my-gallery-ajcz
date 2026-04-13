import Link from 'next/link';
import { getPhotos, getCollections, getTestimonials, getAbout, getMetafieldValue } from '@/lib/cosmic';
import PhotoCard from '@/components/PhotoCard';
import CollectionCard from '@/components/CollectionCard';
import TestimonialCard from '@/components/TestimonialCard';

export default async function HomePage() {
  const [photos, collections, testimonials, about] = await Promise.all([
    getPhotos(),
    getCollections(),
    getTestimonials(),
    getAbout(),
  ]);

  const featuredPhotos = photos.slice(0, 6);
  const featuredCollections = collections.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  const heroImage = featuredPhotos[0]?.metadata?.image?.imgix_url;
  const photographerName = about ? getMetafieldValue(about.metadata?.name) : '';
  const tagline = about ? getMetafieldValue(about.metadata?.tagline) : '';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {heroImage ? (
          <img
            src={`${heroImage}?w=2400&h=1600&fit=crop&auto=format,compress&q=80`}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-primary-950" />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight animate-fade-in-up">
            My Gallery
          </h1>
          {tagline && (
            <p className="mt-4 text-lg sm:text-xl text-white/80 font-light animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {tagline}
            </p>
          )}
          {photographerName && (
            <p className="mt-2 text-sm text-white/60 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              by {photographerName}
            </p>
          )}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link
              href="/photos"
              className="inline-flex items-center px-6 py-3 bg-white text-neutral-950 font-semibold text-sm rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Browse Gallery
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/collections"
              className="inline-flex items-center px-6 py-3 bg-white/10 text-white font-semibold text-sm rounded-full hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm border border-white/20"
            >
              View Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Photos */}
      {featuredPhotos.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-heading">Recent Work</h2>
              <p className="section-subheading">A selection of our latest photographs</p>
            </div>
            <Link
              href="/photos"
              className="hidden sm:inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              View all photos
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPhotos.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} priority={index < 3} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/photos"
              className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View all photos →
            </Link>
          </div>
        </section>
      )}

      {/* Featured Collections */}
      {featuredCollections.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="section-heading">Collections</h2>
                <p className="section-subheading">Curated groups of photographs telling a story</p>
              </div>
              <Link
                href="/collections"
                className="hidden sm:inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
              >
                View all collections
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCollections.map((collection) => (
                <CollectionCard key={collection.id} collection={collection} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {featuredTestimonials.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">What Clients Say</h2>
            <p className="section-subheading mx-auto">Kind words from people we&apos;ve worked with</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          {testimonials.length > 3 && (
            <div className="mt-10 text-center">
              <Link
                href="/testimonials"
                className="inline-flex items-center px-6 py-3 bg-neutral-950 text-white font-medium text-sm rounded-full hover:bg-neutral-800 transition-colors"
              >
                Read more testimonials
              </Link>
            </div>
          )}
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Let&apos;s Create Something Beautiful
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Interested in working together? Get in touch to discuss your next project.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center px-8 py-3 bg-white text-neutral-950 font-semibold text-sm rounded-full hover:bg-gray-100 transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}