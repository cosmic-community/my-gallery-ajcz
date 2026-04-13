import type { Metadata } from 'next';
import { getAbout, getMetafieldValue } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'About — My Gallery',
  description: 'Learn more about the photographer behind the lens.',
};

export default async function AboutPage() {
  const about = await getAbout();

  if (!about) {
    return (
      <div className="py-20 text-center max-w-7xl mx-auto px-4">
        <h1 className="section-heading">About</h1>
        <p className="text-gray-500 mt-4">About information will be available soon.</p>
      </div>
    );
  }

  const name = getMetafieldValue(about.metadata?.name);
  const tagline = getMetafieldValue(about.metadata?.tagline);
  const bio = getMetafieldValue(about.metadata?.bio);
  const email = getMetafieldValue(about.metadata?.email);
  const instagram = getMetafieldValue(about.metadata?.instagram);
  const portraitUrl = about.metadata?.portrait?.imgix_url;

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Portrait */}
        <div className="order-2 lg:order-1">
          {portraitUrl ? (
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 shadow-xl">
              <img
                src={`${portraitUrl}?w=1200&h=1600&fit=crop&auto=format,compress&q=90`}
                alt={name || 'Photographer portrait'}
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
              <svg className="w-24 h-24 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-28">
          <div className="inline-block mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              About
            </span>
          </div>

          {name && (
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              {name}
            </h1>
          )}

          {tagline && (
            <p className="mt-3 text-xl text-gray-500 font-light">{tagline}</p>
          )}

          {bio && (
            <div className="mt-8 prose prose-gray prose-lg max-w-none">
              {bio.split('\n').map((paragraph, index) => {
                if (!paragraph.trim()) return null;
                return (
                  <p key={index} className="text-gray-600 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          )}

          {/* Contact */}
          {(email || instagram) && (
            <div className="mt-10 pt-8 border-t border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Get in Touch
              </h3>
              <div className="flex flex-col gap-3">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-primary-50 flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    <span className="text-sm font-medium">{email}</span>
                  </a>
                )}
                {instagram && (
                  <a
                    href={instagram.startsWith('http') ? instagram : `https://instagram.com/${instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-primary-50 flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </span>
                    <span className="text-sm font-medium">
                      {instagram.startsWith('http') ? 'Instagram' : instagram}
                    </span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}