import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import CourseCard from '@/components/CourseCard';
import { courses } from '@/lib/data';

export const metadata = {
  title: 'Courses',
  description: 'Browse all courses at Danyar Academy across AI, Web Development, and Data Science.'
};

export default function CoursesPage() {
  return (
    <main>
      <Header />
      <Section title="All Courses" subtitle="Find the perfect course for your goals.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  );
}
