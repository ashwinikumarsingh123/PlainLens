"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  RotateCcw,
  Share2,
} from "lucide-react";
import { AnalysisResponse } from "@/types/analysis";
import { buildWhatsAppUrl, formatSummaryText } from "@/lib/format";

interface ResultCardProps {
  result: AnalysisResponse;
  onReset: () => void;
}

export function ResultCard({ result, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummaryText(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f1] px-3.5 py-1.5 text-sm font-semibold text-[#1d6f5f]">
          <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          {result.document_type}
        </span>
      </div>

      {/* Card 1 — The Bottom Line */}
      <article className="rounded-3xl border border-[#cde3dc] bg-[#eaf4f1] p-5 shadow-sm sm:p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1d6f5f]">
          The Bottom Line
        </h2>
        <p className="mt-2 text-lg leading-relaxed font-medium text-[#182420]">
          {result.bottom_line}
        </p>
      </article>

      {/* Card 2 — What You Need to Do */}
      <article className="rounded-3xl border border-[#e6e0d6] bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1f2421]">
          What You Need to Do
        </h2>
        {result.action_items.length > 0 ? (
          <ul className="mt-3 flex flex-col gap-3">
            {result.action_items.map((item, idx) => (
              <li
                key={`${idx}-${item}`}
                className="flex items-start gap-3 text-base leading-relaxed text-[#1f2421]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1d6f5f]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2.5 text-base leading-relaxed text-[#5b625d]">
            No immediate action needed.
          </p>
        )}
      </article>

      {/* Card 3 — Watch Out For */}
      <article className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-900">
          <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
          Watch Out For
        </h2>
        {result.watch_out_for.length > 0 ? (
          <ul className="mt-3 flex flex-col gap-2.5">
            {result.watch_out_for.map((item, idx) => (
              <li
                key={`${idx}-${item}`}
                className="flex items-start gap-2.5 text-base leading-relaxed text-amber-950"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-600"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2.5 text-base leading-relaxed text-amber-900/80">
            Nothing unusual spotted.
          </p>
        )}
      </article>

      {/* Footer Actions */}
      <div className="flex flex-col gap-3 pt-1">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-[#d8d0c3] bg-white px-4 py-3 text-base font-semibold text-[#1f2421] transition-colors hover:border-[#1d6f5f] hover:bg-[#eaf4f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f]"
          >
            {copied ? (
              <>
                <Check className="h-5 w-5 text-[#1d6f5f]" aria-hidden="true" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-5 w-5 text-[#5b625d]" aria-hidden="true" />
                Copy Summary
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(result)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#1d6f5f] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#16594c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f]"
          >
            <Share2 className="h-5 w-5" aria-hidden="true" />
            Share on WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#efeae2] px-4 py-3 text-base font-semibold text-[#1f2421] transition-colors hover:bg-[#e5dfd5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f]"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          Check Another Document
        </button>
      </div>

      <p className="px-2 pt-1 text-center text-xs leading-relaxed text-[#5b625d]">
        {result.disclaimer}
      </p>
    </section>
  );
}
