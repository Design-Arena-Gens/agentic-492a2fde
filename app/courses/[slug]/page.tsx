import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { courses, getCourseBySlug, getInstructorById } from '@/lib/data';
import Link from 'next/link';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const course = getCourseBySlug(params.slug);
  return {
    title: course ? course.title : 'Course',
    description: course?.description
  };
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = getCourseBySlug(params.slug);
  if (!course) return null;
  const instructor = getInstructorById(course.instructorId);

  return (
    <main>
      <Header />
      <Section title={course.title} subtitle={course.description}>
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <span className="badge">{course.category}</span>
              <span>{course.level}</span>
              <span aria-hidden>?</span>
              <span className="font-semibold text-slate-900">${course.price}</span>
            </div>

            <div className="mt-8">
              {course.curriculum.map((sec) => (
                <details key={sec.title} className="mb-4">
                  <summary className="cursor-pointer font-semibold text-slate-900">{sec.title}</summary>
                  <ul className="mt-2 list-disc pl-6 text-sm text-slate-700">
                    {sec.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>

          <aside className="card p-5 h-max">
            <div className="flex items-center gap-4">
              <span className="h-12 w-12 rounded-full bg-slate-200 inline-block" aria-hidden="true" />
              <div>
                <div className="font-semibold text-slate-900">{instructor.name}</div>
                <div className="text-xs text-slate-500">{instructor.title}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{instructor.bio}</p>
            <div className="mt-4">
              <a href="#enroll" className="btn btn-primary w-full" aria-label="Enroll now">Enroll Now</a>
            </div>
            <p className="mt-2 text-center text-xs text-slate-500">30-day money-back guarantee</p>
          </aside>
        </div>

        <div id="enroll" className="sr-only" aria-hidden="true" />
      </Section>
      <Section title="You might also like">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.filter((c) => c.slug !== course.slug).slice(0,3).map((c) => (
            <article key={c.slug} className="card p-5">
              <h3 className="font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600 line-clamp-2">{c.description}</p>
              <Link className="btn btn-secondary mt-4" href={`/courses/${c.slug}`}>View Course</Link>
            </article>
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  );
}
