"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export function LoadingCard() {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSlow(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-3xl border border-[#e6e0d6] bg-white px-6 py-12 text-center shadow-sm"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf4f1] text-[#1d6f5f]">
        <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
      </div>
      <h2 className="text-xl font-semibold text-[#1f2421]">
        Reading your document...
      </h2>
      <p className="mt-2 max-w-xs text-base leading-relaxed text-[#5b625d]">
        {isSlow
          ? "Waking up the server—this can take a few seconds the first time."
          : "Turning fine print into clear, simple words for you."}
      </p>
    </section>
  );
}
