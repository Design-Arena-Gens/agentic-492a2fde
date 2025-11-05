import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import CategoryCard from '@/components/CategoryCard';
import CourseCard from '@/components/CourseCard';
import TestimonialCard from '@/components/Testimonial';
import InstructorCard from '@/components/InstructorCard';
import { courses, testimonials, instructors } from '@/lib/data';

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />

      <Section
        id="categories"
        title="Explore Categories"
        subtitle="Choose your path and start learning today."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CategoryCard title="AI" description="LLMs, ML, and applied AI" href="/courses#ai" color="blue" />
          <CategoryCard title="Web Development" description="Modern web apps with React & Next.js" href="/courses#web" color="green" />
          <CategoryCard title="Data Science" description="Analytics, visualization, and pipelines" href="/courses#data" color="blue" />
        </div>
      </Section>

      <Section title="Featured Courses" subtitle="Learn by building real projects.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />)
          )}
        </div>
      </Section>

      <Section title="What Students Say" subtitle="Real feedback from successful learners.">
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </Section>

      <Section title="Meet Our Instructors" subtitle="Experienced mentors dedicated to your success.">
        <div className="grid gap-6 md:grid-cols-3">
          {instructors.map((i) => (
            <InstructorCard key={i.id} instructor={i} />
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  );
}
