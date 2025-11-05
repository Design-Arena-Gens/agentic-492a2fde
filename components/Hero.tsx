import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div className="container-max grid gap-10 py-16 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
            Learn Computer Skills and AI
            <span className="block text-primary">with Danyar Academy</span>
          </h1>
          <p className="mt-4 text-lg text-slate-700 max-w-prose">
            Master in-demand skills in AI, Web Development, and Data Science with hands-on projects, expert mentors, and a community-first approach.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses" className="btn btn-primary">Explore Courses</Link>
            <a href="#categories" className="btn btn-secondary">Browse Categories</a>
          </div>
        </div>
        <div aria-hidden="true" className="relative">
          <div className="card p-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="h-24 rounded-lg bg-blue-100" />
              <div className="h-24 rounded-lg bg-emerald-100" />
              <div className="h-24 rounded-lg bg-blue-100" />
              <div className="h-24 rounded-lg bg-emerald-100" />
              <div className="h-24 rounded-lg bg-blue-100" />
              <div className="h-24 rounded-lg bg-emerald-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
