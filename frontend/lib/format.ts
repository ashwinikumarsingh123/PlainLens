import { AnalysisResponse } from "@/types/analysis";

export const MAX_UPLOAD_MB = 10;
export const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;

export const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function formatSummaryText(result: AnalysisResponse): string {
  const lines: string[] = [
    `PlainLens Summary — ${result.document_type}`,
    "",
    "The Bottom Line:",
    result.bottom_line,
  ];

  lines.push("", "What You Need to Do:");
  if (result.action_items.length > 0) {
    result.action_items.forEach((item) => lines.push(`• ${item}`));
  } else {
    lines.push("• No immediate action needed.");
  }

  if (result.watch_out_for.length > 0) {
    lines.push("", "Watch Out For:");
    result.watch_out_for.forEach((item) => lines.push(`• ${item}`));
  }

  lines.push("", result.disclaimer);
  return lines.join("\n");
}

export function buildWhatsAppUrl(result: AnalysisResponse): string {
  const text = encodeURIComponent(formatSummaryText(result));
  return `https://wa.me/?text=${text}`;
}
