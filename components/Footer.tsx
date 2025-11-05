export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-max py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded bg-primary inline-block" aria-hidden="true" />
            <span className="text-lg font-extrabold">Danyar Academy</span>
          </div>
          <p className="mt-3 text-sm text-slate-600 max-w-xs">
            Empowering learners with practical skills in AI, Web Development, and Data Science.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold text-slate-900">Academy</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-primary" href="/courses">Courses</a></li>
            <li><a className="hover:text-primary" href="/blog">Blog</a></li>
            <li><a className="hover:text-primary" href="/contact">Contact</a></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Follow</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-primary" href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
            <li><a className="hover:text-primary" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-primary" href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Newsletter</h3>
          <form className="mt-3 flex gap-2" onSubmit={(e)=>e.preventDefault()} aria-label="Newsletter subscription">
            <input aria-label="Email address" type="email" required placeholder="you@example.com" className="w-full rounded-md border-slate-300 focus:border-primary focus:ring-primary" />
            <button className="btn btn-secondary">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        ? {new Date().getFullYear()} Danyar Academy. All rights reserved.
      </div>
    </footer>
  );
}
