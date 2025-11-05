import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container-max flex h-16 items-center justify-between" role="navigation" aria-label="Main Navigation">
        <Link href="/" className="inline-flex items-center gap-2" aria-label="Danyar Academy home">
          <span className="h-8 w-8 rounded bg-primary inline-block" aria-hidden="true" />
          <span className="text-lg font-extrabold tracking-tight">Danyar Academy</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          <Link href="/courses" className="text-sm font-medium text-slate-700 hover:text-primary">Courses</Link>
          <Link href="/blog" className="text-sm font-medium text-slate-700 hover:text-primary">Blog</Link>
          <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-primary">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/courses" className="btn btn-primary">Browse Courses</Link>
        </div>
      </div>
    </header>
  );
}
