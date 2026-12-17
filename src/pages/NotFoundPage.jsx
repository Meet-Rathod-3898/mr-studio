import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | MR Studio"
        description="The requested page could not be found on MR Studio."
      />
      <section className="flex min-h-[65vh] items-center bg-ivory py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <span className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-gold-600">
            404 Error
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-forest sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-charcoal-muted">
            The page you’re looking for may have moved or doesn’t exist. Return to the MR Studio
            homepage to continue browsing.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-forest-700"
            >
              <Home className="h-4 w-4 text-gold" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest hover:bg-ivory-100"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Contact MR Studio</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
