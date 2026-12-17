import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-6">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl font-light text-stone">404</h1>
        <h2 className="mt-4 font-serif text-2xl font-light text-stone">Page not found</h2>
        <p className="mt-3 text-base text-stone/70">
          The page you are looking for is not part of this reserve.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex bg-bronze px-6 py-3 text-[11px] tracking-luxury text-warm-light uppercase"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
