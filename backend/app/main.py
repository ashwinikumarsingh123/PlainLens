from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings, get_settings
from app.schemas import AnalysisResponse, HealthResponse, Language
from app.services.analyzer import analyze_document

ALLOWED_MIME_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
}

settings = get_settings()

app = FastAPI(
    title="PlainLens API",
    description="Phase 1 in-memory FastAPI backend for plain-language document explanations.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
def health_check(cfg: Settings = Depends(get_settings)) -> HealthResponse:
    return HealthResponse(status="ok", model=cfg.gemini_model)


@app.post("/analyze", response_model=AnalysisResponse)
async def analyze(
    file: UploadFile = File(...),
    language: Language = Form("english"),
    cfg: Settings = Depends(get_settings),
) -> AnalysisResponse:
    content_type = (file.content_type or "").lower().strip()
    if content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                f"Unsupported file type '{content_type or 'unknown'}'. "
                "Allowed types: image/jpeg, image/png, image/webp, application/pdf."
            ),
        )

    file_bytes = await file.read(cfg.max_upload_bytes + 1)
    if len(file_bytes) > cfg.max_upload_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File exceeds maximum allowed size of {cfg.max_upload_mb} MB.",
        )

    if not file_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )

    return analyze_document(
        file_bytes=file_bytes,
        mime_type=content_type,
        language=language,
        settings=cfg,
    )
