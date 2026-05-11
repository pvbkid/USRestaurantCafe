import Link from "next/link";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#f9f7f4] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl text-[#8b7355] mb-4">404</h1>
        <h2 className="text-3xl text-[#5a4a3a] mb-4">Page Not Found</h2>
        <p className="text-lg text-[#8b7355] mb-8 max-w-md mx-auto">
          The page you&apos;re looking for seems to have wandered off. Let&apos;s get you back to our table.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors"
        >
          <Home size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
