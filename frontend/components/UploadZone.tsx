"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  FileText,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import {
  ALLOWED_MIME_TYPES,
  formatFileSize,
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_MB,
} from "@/lib/format";

interface UploadZoneProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  onValidationError: (message: string | null) => void;
  onAnalyze: () => void;
  disabled?: boolean;
}

export function UploadZone({
  selectedFile,
  onFileSelect,
  onValidationError,
  onAnalyze,
  disabled = false,
}: UploadZoneProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  const handleFilePicked = (file: File | undefined) => {
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      onValidationError(
        "That file type isn't supported. Please take a photo or choose a JPG, PNG, WebP image, or a PDF."
      );
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      onValidationError(
        `This file is too large (${formatFileSize(file.size)}). Please choose a file under ${MAX_UPLOAD_MB} MB.`
      );
      return;
    }

    if (file.size === 0) {
      onValidationError(
        "This file looks empty. Please try taking the photo again or choosing another file."
      );
      return;
    }

    onValidationError(null);
    onFileSelect(file);
  };

  const clearSelection = () => {
    onFileSelect(null);
    onValidationError(null);
    if (cameraInputRef.current) cameraInputRef.current.value = "";
    if (uploadInputRef.current) uploadInputRef.current.value = "";
  };

  return (
    <section className="rounded-3xl border border-[#e6e0d6] bg-white p-5 shadow-sm sm:p-6">
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFilePicked(e.target.files?.[0])}
      />
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,application/pdf"
        className="hidden"
        onChange={(e) => handleFilePicked(e.target.files?.[0])}
      />

      {!selectedFile ? (
        <div className="flex flex-col gap-3.5">
          <button
            type="button"
            disabled={disabled}
            onClick={() => cameraInputRef.current?.click()}
            className="flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl bg-[#1d6f5f] px-5 py-4 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-[#16594c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f] disabled:opacity-60"
          >
            <Camera className="h-6 w-6 shrink-0" aria-hidden="true" />
            Take Photo
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => uploadInputRef.current?.click()}
            className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-2xl border-2 border-[#d8d0c3] bg-[#faf8f5] px-5 py-3.5 text-lg font-semibold text-[#1f2421] transition-colors hover:border-[#1d6f5f] hover:bg-[#eaf4f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f] disabled:opacity-60"
          >
            <Upload className="h-6 w-6 shrink-0 text-[#1d6f5f]" aria-hidden="true" />
            Upload File
          </button>

          <p className="pt-1 text-center text-sm text-[#5b625d]">
            Photos (JPG, PNG, WebP) or PDF &middot; Up to {MAX_UPLOAD_MB} MB
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {previewUrl ? (
            <div className="overflow-hidden rounded-2xl border border-[#e6e0d6] bg-[#faf8f5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={`Preview of ${selectedFile.name}`}
                className="max-h-72 w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex items-center gap-3.5 rounded-2xl border border-[#e6e0d6] bg-[#faf8f5] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f1] text-[#1d6f5f]">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-[#1f2421]">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-[#5b625d]">
                  PDF &middot; {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 text-sm text-[#5b625d]">
            <span className="truncate font-medium">
              {selectedFile.name} ({formatFileSize(selectedFile.size)})
            </span>
            <button
              type="button"
              disabled={disabled}
              onClick={clearSelection}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3 font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-600 disabled:opacity-60"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Remove / Change
            </button>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={onAnalyze}
            className="flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#1d6f5f] px-5 py-4 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-[#16594c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f] disabled:opacity-60"
          >
            <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
            Explain This Simply
          </button>
        </div>
      )}
    </section>
  );
}
