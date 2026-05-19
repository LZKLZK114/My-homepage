import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-8xl font-bold text-white/10 select-none">404</p>
        <h2 className="text-xl font-semibold text-white mt-4">
          Page not found
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-6 py-2.5 rounded-xl glass-hover text-sm text-gray-300 hover:text-white transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
