import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="flex-1 flex items-center justify-center py-40 px-6"
      >
        <div className="text-center max-w-md">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-5">404</p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal mb-5 leading-snug">Page not found</h1>
          <p className="text-charcoal/70 text-lg mb-10 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-burgundy text-soft-white text-base font-medium rounded-sm hover:bg-dark-burgundy transition-colors"
          >
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
