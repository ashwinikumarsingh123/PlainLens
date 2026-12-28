import { AnalysisResponse, HealthResponse, Language } from "@/types/analysis";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function checkHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    method: "GET",
    cache: "no-store",
  });
  if (!response.ok) {
    throw new ApiError("Could not reach the PlainLens server.", response.status);
  }
  return response.json();
}

export async function analyzeDocument(
  file: File,
  language: Language
): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("language", language);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new ApiError(
      "We couldn't connect to the PlainLens server. Please check that the backend is running and your internet connection is working."
    );
  }

  if (!response.ok) {
    let serverDetail = "";
    try {
      const payload = (await response.json()) as { detail?: unknown };
      if (typeof payload.detail === "string") {
        serverDetail = payload.detail;
      }
    } catch {
      // Ignore JSON parse errors and fall back to friendly messages
    }

    if (response.status === 400) {
      throw new ApiError(
        serverDetail ||
          "This file couldn't be read. Please upload a clear JPG, PNG, WebP photo or a PDF document.",
        400
      );
    }
    if (response.status === 413) {
      throw new ApiError(
        "This file is too large. Please choose a photo or PDF smaller than 10 MB.",
        413
      );
    }
    if (response.status === 500) {
      throw new ApiError(
        serverDetail ||
          "The server had a small problem while checking this document. Please try again in a moment.",
        500
      );
    }
    if (response.status === 502) {
      throw new ApiError(
        "The explanation service is temporarily busy. Please wait a few seconds and try again.",
        502
      );
    }

    throw new ApiError(
      "Something went wrong while reading your document. Please try again.",
      response.status
    );
  }

  return (await response.json()) as AnalysisResponse;
}
