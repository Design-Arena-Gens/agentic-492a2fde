import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';

const roboto = Roboto({ subsets: ['latin'], weight: ['300', '400', '500', '700'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-492a2fde.vercel.app'),
  title: {
    default: 'Danyar Academy ? Computer Skills & AI Training',
    template: '%s ? Danyar Academy'
  },
  description:
    'Danyar Academy offers modern, hands-on training in AI, Web Development, and Data Science. Learn from expert instructors and build career-ready skills.',
  openGraph: {
    title: 'Danyar Academy ? Computer Skills & AI Training',
    description:
      'Modern, hands-on courses in AI, Web Development, and Data Science. Enroll today and accelerate your career.',
    url: 'https://agentic-492a2fde.vercel.app',
    siteName: 'Danyar Academy',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Danyar Academy ? Computer Skills & AI Training',
    description:
      'Modern, hands-on courses in AI, Web Development, and Data Science. Enroll today and accelerate your career.'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={roboto.className + ' bg-white text-slate-800'}>
        {children}
      </body>
    </html>
  );
}
