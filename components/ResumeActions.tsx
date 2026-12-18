"use client";

import { Printer } from "lucide-react";

export default function ResumeActions() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer print:hidden"
    >
      <Printer className="w-4 h-4" />
      <span>Print / Save PDF</span>
    </button>
  );
}
