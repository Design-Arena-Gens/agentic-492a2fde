import Link from 'next/link';
import type { Course } from '@/lib/data';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card overflow-hidden">
      <div className="h-40 w-full bg-slate-100" role="img" aria-label={`${course.title} thumbnail`} />
      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="badge">{course.category}</span>
          <span className="text-xs text-slate-500">{course.level}</span>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-slate-900">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{course.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-bold text-slate-900">${course.price}</span>
          <Link href={`/courses/${course.slug}`} className="btn btn-primary">Enroll</Link>
        </div>
      </div>
    </article>
  );
}
