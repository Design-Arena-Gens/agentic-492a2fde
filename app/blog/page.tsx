import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { blog } from '@/lib/data';
import Link from 'next/link';

export const metadata = {
  title: 'Blog',
  description: 'Insights on AI, Web Development, and Data Science from Danyar Academy.'
};

export default function BlogPage() {
  return (
    <main>
      <Header />
      <Section title="Danyar Academy Blog" subtitle="Industry insights, tutorials, and academy news.">
        <div className="grid gap-6 md:grid-cols-2">
          {blog.map((p) => (
            <article key={p.slug} className="card p-5">
              <h3 className="text-xl font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
              <div className="mt-3 text-xs text-slate-500">By {p.author} ? {new Date(p.date).toLocaleDateString()}</div>
              <Link className="btn btn-primary mt-4" href={`/blog/${p.slug}`}>Read More</Link>
            </article>
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  );
}
