"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { UploadZone } from "@/components/UploadZone";
import { LoadingCard } from "@/components/LoadingCard";
import { ResultCard } from "@/components/ResultCard";
import { ErrorBanner } from "@/components/ErrorBanner";
import { analyzeDocument } from "@/lib/api";
import { AnalysisResponse, Language } from "@/types/analysis";

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("english");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setError(null);
    setIsLoading(true);
    try {
      const data = await analyzeDocument(selectedFile, language);
      setResult(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSelectedFile(null);
    setError(null);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-between px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-5">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          disabled={isLoading}
        />

        {error && (
          <ErrorBanner message={error} onDismiss={() => setError(null)} />
        )}

        {isLoading ? (
          <LoadingCard />
        ) : result ? (
          <ResultCard result={result} onReset={handleReset} />
        ) : (
          <UploadZone
            selectedFile={selectedFile}
            onFileSelect={setSelectedFile}
            onValidationError={setError}
            onAnalyze={handleAnalyze}
            disabled={isLoading}
          />
        )}
      </div>

      <footer className="pt-8 pb-2 text-center">
        <p className="text-xs text-[#5b625d]">
          Your files are processed in memory and never saved.
        </p>
      </footer>
    </main>
  );
}
