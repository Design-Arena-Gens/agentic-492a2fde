import type { Instructor } from '@/lib/data';

export default function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <article className="card p-5">
      <div className="flex items-center gap-4">
        <span className="h-14 w-14 rounded-full bg-slate-200 inline-block" aria-hidden="true" />
        <div>
          <h3 className="font-semibold text-slate-900">{instructor.name}</h3>
          <p className="text-xs text-slate-500">{instructor.title}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600">{instructor.bio}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {instructor.expertise.map((e) => (
          <span key={e} className="badge">{e}</span>
        ))}
      </div>
    </article>
  );
}
