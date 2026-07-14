import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-6 flex items-center justify-center">
      <div className="max-w-lg w-full rounded-2xl border border-indigo-400/40 bg-white/10 p-8 text-center backdrop-blur">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-200">
          404
        </p>
        <h1 className="mb-3 text-3xl font-bold text-white">
          Page not found
        </h1>
        <p className="mb-6 text-gray-300">
          The page you requested could not be found. Return to the home page and try again.
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-indigo-700 transition hover:bg-gray-100"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
