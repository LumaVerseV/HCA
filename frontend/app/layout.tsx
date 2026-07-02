import type { Metadata } from 'next';
import './globals.css';
import { mainNav, school } from '@/lib/schoolData';

export const metadata: Metadata = {
  title: 'Harrison Christian Academy',
  description: 'Empowering young minds through faith and excellence',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-950">
        <header className="border-b border-emerald-100 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <a href="/" className="block">
                <p className="text-2xl font-bold text-primary-dark">{school.name}</p>
                <p className="text-sm text-gray-600">{school.tagline}</p>
              </a>
              <nav className="flex flex-wrap gap-2 text-sm font-medium" aria-label="Main navigation">
                {mainNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-md px-3 py-2 text-gray-700 transition hover:bg-emerald-50 hover:text-primary-dark"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">{children}</main>
        <footer className="mt-12 border-t border-emerald-100 bg-white py-8">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 text-sm text-gray-600 md:grid-cols-3">
            <div>
              <p className="font-semibold text-gray-950">{school.name}</p>
              <p className="mt-2">{school.tagline}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-950">School Details</p>
              <p className="mt-2">NPO: {school.npoNumber}</p>
              <p>Registration: {school.registrationNumber}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-950">Contact</p>
              <p className="mt-2">{school.phone}</p>
              <p>{school.email}</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
