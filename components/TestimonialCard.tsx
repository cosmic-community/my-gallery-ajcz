import type { Testimonial } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const clientName = getMetafieldValue(testimonial.metadata?.client_name);
  const quote = getMetafieldValue(testimonial.metadata?.quote);
  const project = getMetafieldValue(testimonial.metadata?.project);
  const photoUrl = testimonial.metadata?.client_photo?.imgix_url;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
      <svg className="w-8 h-8 text-primary-400 mb-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
      </svg>
      {quote && (
        <p className="text-gray-700 leading-relaxed text-sm sm:text-base italic">
          &ldquo;{quote}&rdquo;
        </p>
      )}
      <div className="mt-6 flex items-center gap-3">
        {photoUrl ? (
          <img
            src={`${photoUrl}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={clientName || 'Client'}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold text-lg">
            {clientName ? clientName.charAt(0).toUpperCase() : '?'}
          </div>
        )}
        <div>
          {clientName && (
            <p className="font-semibold text-gray-900 text-sm">{clientName}</p>
          )}
          {project && (
            <p className="text-gray-500 text-xs">{project}</p>
          )}
        </div>
      </div>
    </div>
  );
}