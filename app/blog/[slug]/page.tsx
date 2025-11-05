import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { blog, getPostBySlug } from '@/lib/data';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return blog.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  return {
    title: post ? post.title : 'Blog Post',
    description: post?.excerpt
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return null;
  return (
    <main>
      <Header />
      <Section title={post.title} subtitle={`By ${post.author} ? ${new Date(post.date).toLocaleDateString()}`}>
        <article className="prose max-w-none">
          <p>{post.content}</p>
        </article>
      </Section>
      <Footer />
    </main>
  );
}
