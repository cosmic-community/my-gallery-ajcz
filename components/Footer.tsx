import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-gray-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="text-xl font-bold text-white tracking-tight">
              My Gallery
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Capturing moments that tell stories. A creative photography portfolio
              showcasing the beauty of the world through a unique lens.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {[
                { href: '/photos', label: 'Photos' },
                { href: '/collections', label: 'Collections' },
                { href: '/about', label: 'About' },
                { href: '/testimonials', label: 'Testimonials' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Get in Touch</h3>
            <p className="mt-4 text-sm leading-relaxed">
              Interested in working together? Reach out through the about page
              for contact information and social media links.
            </p>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-white/10 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} My Gallery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}