import type { Testimonial } from '@/lib/data';

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="card p-5">
      <blockquote className="text-slate-700">?{t.quote}?</blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="h-10 w-10 rounded-full bg-slate-200 inline-block" aria-hidden="true" />
        <div>
          <div className="font-semibold text-slate-900">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
