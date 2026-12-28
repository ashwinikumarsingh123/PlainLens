# PlainLens (Phase 1 — Backend Core)

PlainLens helps non-technical users upload a photo or PDF of a confusing document (electricity bill, medical lab report, bank notice, insurance clause) and receive a calm, plain-language explanation powered by Gemini.

Phase 1 includes only the in-memory FastAPI backend (`backend/`). No database, authentication, or frontend is included yet.

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set your `GEMINI_API_KEY`.

## Run

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

- Health check: `GET http://127.0.0.1:8000/health`
- Interactive docs (Swagger UI): `http://127.0.0.1:8000/docs`
- Analyze endpoint: `POST http://127.0.0.1:8000/analyze` (`multipart/form-data` with `file` and optional `language`: `english` | `hindi` | `hinglish`)
