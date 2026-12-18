import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <main className="flex flex-col min-h-screen bg-[#e9e9e9] text-zinc-900">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-6">
        <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
          404 · Not Found
        </span>
        <h1 className="text-6xl md:text-8xl font-extralight tracking-tight font-(family-name:--font-outfit)">
          Page not found
        </h1>
        <p className="text-zinc-600 max-w-md font-light">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors mt-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
